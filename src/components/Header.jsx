import { useState, useEffect } from "react"
import pkg from "../../package.json"

const menus = [
  { label: "Beranda", href: "#beranda" },
  { label: "Rute", href: "#rute" },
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
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg shadow-blue-900/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏍️</span>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              RuteMaps
            </span>
            <span className="hidden sm:inline text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-mono">
              v{appVersion}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {menus.map((m) => (
              <a
                key={m.href}
                href={m.href}
                className="text-sm text-slate-300 hover:text-blue-400 transition-colors"
              >
                {m.label}
              </a>
            ))}
            <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium shadow-lg shadow-blue-600/25">
              Touring 🏍️
            </span>
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-mono sm:hidden">
              v{appVersion}
            </span>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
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
          <nav className="md:hidden pb-4 border-t border-slate-800 pt-3 animate-fade-in-up">
            {menus.map((m) => (
              <a
                key={m.href}
                href={m.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm text-slate-300 hover:text-blue-400 transition-colors"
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
