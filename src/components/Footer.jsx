export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏍️</span>
            <span className="text-sm font-semibold text-slate-400">
              RuteMaps - Paguyuban Wong Ramek
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Touring Jalur Lintas Selatan &middot; Juli 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
