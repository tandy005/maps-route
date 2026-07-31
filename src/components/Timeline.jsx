export default function Timeline({ locations, legs }) {
  const items = []

  legs.forEach((leg) => {
    const from = locations.find((l) => l.id === leg.from)
    if (from && !items.find((i) => i.id === from.id)) {
      items.push({ type: "location", ...from })
    }
    items.push({ type: "leg", ...leg })
    const to = locations.find((l) => l.id === leg.to)
    if (to && !items.find((i) => i.id === to.id)) {
      items.push({ type: "location", ...to })
    }
  })

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        if (item.type === "location") {
          const isStay = item.type === "location" && item.id === "borokidul"
          return (
            <div
              key={`loc-${item.id}-${i}`}
              className="flex gap-3 p-3 rounded-xl bg-brand-ink-card border border-brand-ink-line hover:border-brand-gold/30 transition-all"
            >
              <div className="flex-shrink-0">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ background: `${item.color}25`, border: `2px solid ${item.color}` }}
                >
                  {item.icon}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-brand-cream">{item.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/30 font-mono">
                    {item.time}
                  </span>
                  {isStay && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      🌙 Menginap
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-brand-cream/60 mt-0.5 line-clamp-1">{item.address}</p>
                <p className="text-[10px] text-brand-cream/40 mt-0.5">{item.duration} • {item.description}</p>
              </div>
              <a
                href={item.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 self-center px-3 py-1.5 rounded-lg bg-brand-gold/10 text-brand-gold border border-brand-gold/30 text-[11px] font-medium hover:bg-brand-gold/20 transition-all"
                aria-label={`Buka ${item.name} di Google Maps`}
              >
                Maps ↗
              </a>
            </div>
          )
        }
        return (
          <div key={`leg-${item.id}-${i}`} className="flex gap-3 pl-5">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-2 bg-brand-ink-line" />
              <div className="w-6 h-6 rounded-full bg-brand-ink-card border-2 border-brand-gold/40 flex items-center justify-center text-[10px] font-bold text-brand-gold">
                🏍
              </div>
              <div className="w-0.5 h-2 bg-brand-ink-line" />
            </div>
            <div className="flex-1 py-1">
              <div className="text-[11px] text-brand-cream/50 font-mono">
                {item.time} • {item.duration} • {item.distance}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
