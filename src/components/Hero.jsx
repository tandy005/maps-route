export default function Hero() {
  return (
    <section className="relative bg-brand-ink overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,160,74,0.08),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="animate-fade-in-up">
          <p className="text-sm sm:text-base text-brand-gold italic font-medium mb-3 tracking-wide">
            "{`Saklawase Guyub Rukun`}"
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight mb-4">
            <span className="text-shimmer">BRIEFING</span>{" "}
            <span className="text-brand-cream">KOORDINASI</span>
          </h2>

          <p className="text-base sm:text-lg text-brand-cream/70 max-w-2xl mx-auto mb-10">
            Klik setiap titik lokasi untuk melihat detail, jadwal, dan rute langsung ke Google Maps.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#rute"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-gold to-brand-gold-light text-brand-ink font-bold hover:from-brand-gold-light hover:to-brand-gold transition-all shadow-gold-glow hover:shadow-gold-glow-strong"
            >
              🗺️ Lihat Peta Rute
            </a>
            <a
              href="#jadwal"
              className="px-8 py-3.5 rounded-xl bg-brand-ink-card text-brand-cream font-semibold border border-brand-ink-line hover:border-brand-gold/40 transition-all"
            >
              📋 Lihat Jadwal
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
