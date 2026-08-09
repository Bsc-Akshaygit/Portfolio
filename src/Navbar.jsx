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

    setTimeout(() => {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#060016]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:px-10 md:py-4 lg:px-16">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            onTouchEnd={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="min-h-[44px] min-w-[44px] inline-flex items-center text-pink-500 text-xl sm:text-2xl md:text-3xl font-bold font-serif tracking-wide transition-colors duration-300 hover:text-pink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016] rounded-lg"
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
                        ? "relative min-h-[44px] px-5 py-2 rounded-full bg-pink-600/20 border border-pink-500 text-white font-medium shadow-[0_0_20px_rgba(236,72,153,0.15)] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016]"
                        : "relative min-h-[44px] px-5 py-2 rounded-full text-gray-300 font-medium border border-transparent transition-all duration-300 ease-out hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060016]"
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
            onTouchEnd={(e) => {
              e.preventDefault();
              setMenuOpen((open) => !open);
            }}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/10 p-2 text-gray-200 transition-all duration-300 hover:border-pink-500/40 hover:text-pink-400 hover:bg-pink-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 md:hidden transition-all duration-300 ${
          menuOpen
            ? "z-40 opacity-100 !pointer-events-auto"
            : "-z-10 opacity-0 !pointer-events-none touch-none select-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            menuOpen ? "bg-black/60 backdrop-blur-sm opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={`absolute inset-x-4 top-[calc(3.5rem+0.75rem+1px)] sm:top-[calc(4rem+1px)] border border-white/10 bg-[#0d0820]/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/50 overflow-hidden transform transition-all duration-300 ease-out ${
            menuOpen ? "translate-y-0 opacity-100 scale-100" : "-translate-y-4 opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col gap-1.5 p-3">
            {NAV_ITEMS.map(({ id, label }, index) => {
              const isActive = activeSection === id;

              return (
                <li
                  key={id}
                  className="transform transition-all duration-300 ease-out"
                  style={{
                    transitionDelay: menuOpen ? `${index * 60}ms` : "0ms",
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    onTouchEnd={(e) => {
                      e.preventDefault();
                      scrollToSection(id);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "w-full text-left px-5 py-4 min-h-[52px] rounded-xl bg-pink-600/20 border border-pink-500/70 text-white font-medium shadow-[0_0_24px_rgba(236,72,153,0.12)] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0820]"
                        : "w-full text-left px-5 py-4 min-h-[52px] rounded-xl text-gray-300 font-medium border border-transparent transition-all duration-300 ease-out hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0820]"
                    }
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
