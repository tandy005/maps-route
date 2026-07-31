import { useState, useEffect } from "react"
import pkg from "../../package.json"
import logo from "../assets/logo.jpeg"

const menus = [
  { label: "Beranda", href: "#beranda" },
  { label: "Rute", href: "#rute" },
  { label: "Jadwal", href: "#jadwal" },
  { label: "Detail", href: "#detail" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const appVersion = pkg.version

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-ink/95 backdrop-blur-md shadow-lg shadow-brand-gold/10"
          : "bg-gradient-to-b from-brand-ink/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Paguyuban Wong Ramek"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-gold/40 shadow-gold-glow"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-sm sm:text-base font-bold text-brand-cream">
                RuteMaps
              </span>
              <span className="text-[10px] text-brand-gold/80 -mt-0.5 hidden sm:block">
                Wong Ramek
              </span>
            </div>
            <span className="hidden sm:inline text-[10px] px-2 py-0.5 rounded-full bg-brand-gold/15 text-brand-gold border border-brand-gold/30 font-mono">
              v{appVersion}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7">
            {menus.map((m) => (
              <a
                key={m.href}
                href={m.href}
                className="text-sm text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                {m.label}
              </a>
            ))}
            <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-light text-brand-ink font-semibold shadow-gold-glow">
              🏍️ Touring
            </span>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-brand-gold/15 text-brand-gold border border-brand-gold/30 font-mono">
              v{appVersion}
            </span>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-brand-ink-soft transition-colors text-brand-cream"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden pb-4 border-t border-brand-ink-line pt-3 animate-fade-in-up">
            {menus.map((m) => (
              <a
                key={m.href}
                href={m.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                {m.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
