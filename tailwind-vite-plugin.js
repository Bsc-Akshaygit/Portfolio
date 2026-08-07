import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { compile } from 'tailwindcss'

const require = createRequire(import.meta.url)
const SOURCE_EXTENSIONS = /\.(html|jsx?|tsx?|vue|svelte)$/

function resolveStylesheet(id, base) {
  if (id.startsWith('.') || path.isAbsolute(id)) {
    return path.resolve(base, id)
  }

  if (!id.endsWith('.css')) {
    return require.resolve(`${id}/index.css`)
  }

  return require.resolve(id)
}

async function loadStylesheet(id, base) {
  const resolvedPath = resolveStylesheet(id, base)

  return {
    path: resolvedPath,
    base: path.dirname(resolvedPath),
    content: fs.readFileSync(resolvedPath, 'utf8'),
  }
}

async function loadModule(id, base) {
  const resolvedPath = path.resolve(base, id)
  const moduleUrl = pathToFileURL(resolvedPath).href
  const module = await import(moduleUrl)

  return {
    path: resolvedPath,
    base: path.dirname(resolvedPath),
    module: module.default ?? module,
  }
}

function walkSourceFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue

    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkSourceFiles(fullPath, files)
      continue
    }

    if (SOURCE_EXTENSIONS.test(entry.name)) {
      files.push(fullPath)
    }
  }

  return files
}

function extractCandidates(content) {
  const candidates = new Set()
  const patterns = [
    /className\s*=\s*"([^"]+)"/g,
    /className\s*=\s*'([^']+)'/g,
    /className\s*=\s*\{`([^`]+)`\}/g,
    /className\s*=\s*\{"([^"]+)"\}/g,
    /className\s*=\s*\{'([^']+)'\}/g,
    /class\s*=\s*"([^"]+)"/g,
    /class\s*=\s*'([^']+)'/g,
  ]

  for (const pattern of patterns) {
    for (const match of content.matchAll(pattern)) {
      for (const token of match[1].split(/\s+/)) {
        if (token) candidates.add(token)
      }
    }
  }

  return candidates
}

function scanCandidates(root) {
  const candidates = new Set()

  for (const file of walkSourceFiles(root)) {
    const content = fs.readFileSync(file, 'utf8')
    for (const candidate of extractCandidates(content)) {
      candidates.add(candidate)
    }
  }

  return candidates
}

export default function tailwindcss() {
  /** @type {import('vite').ResolvedConfig | undefined} */
  let config

  /** @type {Map<string, Awaited<ReturnType<typeof compile>>>} */
  const compilers = new Map()

  return {
    name: 'tailwindcss',
    enforce: 'pre',
    configResolved(resolved) {
      config = resolved
    },
    async transform(source, id) {
      if (!id.endsWith('.css')) return
      if (!source.includes('@import "tailwindcss"') && !source.includes("@import 'tailwindcss'")) {
        return
      }

      const compiler =
        compilers.get(id) ??
        (await compile(source, {
          base: path.dirname(id),
          loadStylesheet,
          loadModule,
        }))

      compilers.set(id, compiler)

      const candidates = scanCandidates(config.root)
      const code = compiler.build([...candidates])

      return {
        code,
        map: null,
      }
    },
    handleHotUpdate({ file, server }) {
      if (file.endsWith('.css')) {
        compilers.delete(file)
        return
      }

      if (!SOURCE_EXTENSIONS.test(file)) return

      server.ws.send({ type: 'full-reload' })
    },
  }
}
