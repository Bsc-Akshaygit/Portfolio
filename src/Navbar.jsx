import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.55, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#060016]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="text-pink-500 text-2xl md:text-3xl font-bold font-serif tracking-wide transition-colors duration-300 hover:text-pink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016] rounded-lg"
        >
          AKSHAY
        </button>

        <ul className="hidden md:flex items-center gap-2 lg:gap-4">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeSection === id;

            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "relative px-5 py-2 rounded-full bg-pink-600/20 border border-pink-500 text-white font-medium shadow-[0_0_20px_rgba(236,72,153,0.15)] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016]"
                      : "relative px-5 py-2 rounded-full text-gray-300 font-medium border border-transparent transition-all duration-300 ease-out hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016]"
                  }
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 p-2.5 text-gray-200 transition-all duration-300 hover:border-pink-500/40 hover:text-pink-400 hover:bg-pink-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-2 px-6 pb-5">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeSection === id;

            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "w-full text-left px-5 py-3 rounded-2xl bg-pink-600/20 border border-pink-500/80 text-white font-medium shadow-[0_0_24px_rgba(236,72,153,0.12)] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016]"
                      : "w-full text-left px-5 py-3 rounded-2xl text-gray-300 font-medium border border-transparent transition-all duration-300 ease-out hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016]"
                  }
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
