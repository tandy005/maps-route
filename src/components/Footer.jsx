import logo from "../assets/logo.jpeg"

export default function Footer() {
  return (
    <footer className="border-t border-brand-ink-line bg-brand-ink-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Paguyuban Wong Ramek"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold/30"
            />
            <div>
              <div className="text-sm font-bold text-brand-cream">Paguyuban Wong Ramek</div>
              <div className="text-xs text-brand-gold/80">Regional TPL 5 Blok M-N</div>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs text-brand-cream/50 italic">"{`Saklawase Guyub Rukun`}"</p>
            <p className="text-[10px] text-brand-cream/30 mt-1">
              Karya Wisata Touring Jilid 2 • 1-2 Agustus 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
