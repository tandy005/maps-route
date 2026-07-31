import banner from "../assets/Banner.jpeg"

export default function Banner() {
  return (
    <section id="beranda" className="relative pt-16 bg-brand-ink">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,160,74,0.12),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold/30 via-brand-gold-light/20 to-brand-gold/30 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative rounded-2xl overflow-hidden border-2 border-brand-gold/30 shadow-gold-glow-strong">
            <img
              src={banner}
              alt="Karya Wisata Touring Jilid 2 - Jalur Lintas Selatan"
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="px-3 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20">
            📅 {`1 - 2 Agustus 2026`}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-brand-ink-card text-brand-cream/80 border border-brand-ink-line">
            🏍️ 7 Lokasi
          </span>
          <span className="px-3 py-1.5 rounded-full bg-brand-ink-card text-brand-cream/80 border border-brand-ink-line">
            🛣️ 7 Leg
          </span>
          <span className="px-3 py-1.5 rounded-full bg-brand-ink-card text-brand-cream/80 border border-brand-ink-line">
            📏 ~396 km
          </span>
        </div>
      </div>
    </section>
  )
}
