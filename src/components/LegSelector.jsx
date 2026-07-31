export default function LegSelector({ legs, activeLeg, onSelect, dayFilter, setDayFilter }) {
  const filtered = dayFilter ? legs.filter((l) => l.day === dayFilter) : legs
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-semibold text-brand-cream/60 uppercase tracking-wider">
          Pilih Leg Perjalanan
        </div>
        <div className="flex gap-1 p-0.5 rounded-lg bg-brand-ink-card border border-brand-ink-line">
          <button
            onClick={() => setDayFilter(null)}
            className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
              !dayFilter ? "bg-brand-gold text-brand-ink" : "text-brand-cream/60 hover:text-brand-gold"
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setDayFilter(1)}
            className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
              dayFilter === 1 ? "bg-brand-gold text-brand-ink" : "text-brand-cream/60 hover:text-brand-gold"
            }`}
          >
            Hari 1
          </button>
          <button
            onClick={() => setDayFilter(2)}
            className={`px-2.5 py-1 text-[11px] rounded-md font-medium transition-all ${
              dayFilter === 2 ? "bg-brand-gold text-brand-ink" : "text-brand-cream/60 hover:text-brand-gold"
            }`}
          >
            Hari 2
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {filtered.map((leg, i) => {
          const realIndex = legs.findIndex((l) => l.id === leg.id)
          return (
            <button
              key={leg.id}
              onClick={() => onSelect(leg)}
              className={`group relative px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                activeLeg?.id === leg.id
                  ? "bg-gradient-to-r from-brand-gold to-brand-gold-light text-brand-ink shadow-gold-glow"
                  : "bg-brand-ink-card text-brand-cream/70 hover:text-brand-gold border border-brand-ink-line hover:border-brand-gold/40"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${activeLeg?.id === leg.id ? "bg-brand-ink" : "bg-brand-gold/60"}`} />
                Leg {realIndex + 1}
              </span>
              <span className="block text-[10px] mt-0.5 opacity-70">
                {(leg.title.split(":")[1] || leg.title).trim()}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
