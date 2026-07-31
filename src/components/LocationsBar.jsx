export default function LocationsBar({ locations }) {
  return (
    <section className="bg-brand-ink-soft border-y border-brand-ink-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-brand-cream/70 uppercase tracking-widest">
              📍 Lokasi Klik
            </span>
            <span className="hidden sm:inline text-[10px] text-brand-cream/40">→ scroll horizontal</span>
          </div>
          <span className="text-[10px] text-brand-gold/80 font-mono">{locations.length} titik</span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 snap-x snap-mandatory">
          {locations.map((p) => (
            <a
              key={p.id}
              href={p.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-shrink-0 w-52 p-3 rounded-xl bg-brand-ink-card border border-brand-ink-line hover:border-brand-gold/50 hover:shadow-gold-glow transition-all duration-300 snap-start"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: `${p.color}20`, border: `1.5px solid ${p.color}` }}
                >
                  {p.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-brand-cream truncate">{p.name}</div>
                  <div className="text-[10px] text-brand-gold font-mono">{p.time}</div>
                </div>
              </div>
              <div className="text-[10px] text-brand-cream/50 leading-snug line-clamp-2 mb-2">
                {p.address}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-brand-ink-line">
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase ${
                  p.type === "start" ? "bg-emerald-500/15 text-emerald-400" :
                  p.type === "stay" ? "bg-amber-500/15 text-amber-400" :
                  p.type === "destination" ? "bg-rose-500/15 text-rose-400" :
                  "bg-brand-cream/10 text-brand-cream/70"
                }`}>
                  {p.type}
                </span>
                <span className="text-[10px] text-brand-gold font-semibold flex items-center gap-1 group-hover:text-brand-gold-light transition-colors">
                  Maps ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
