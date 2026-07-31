export default function LegDetails({ leg, points }) {
  if (!leg) return null

  const from = points[leg.from]
  const to = points[leg.to]

  return (
    <div className="animate-slide-in space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[10px] font-semibold text-brand-gold uppercase tracking-widest mb-1">
            Hari {leg.day} • {leg.time}
          </div>
          <h3 className="text-lg font-bold text-brand-cream">{leg.title}</h3>
        </div>
        <span className="px-2 py-1 rounded-md bg-brand-gold/10 text-brand-gold border border-brand-gold/30 text-[10px] font-mono whitespace-nowrap">
          {leg.duration}
        </span>
      </div>

      <p className="text-brand-cream/60 text-xs leading-relaxed">{leg.description}</p>

      <div className="grid grid-cols-2 gap-2">
        <div className="p-2.5 rounded-lg bg-brand-ink border border-brand-ink-line">
          <div className="text-[10px] text-brand-cream/50 mb-0.5">Jarak</div>
          <div className="text-sm font-bold text-brand-gold">{leg.distance}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-brand-ink border border-brand-ink-line">
          <div className="text-[10px] text-brand-cream/50 mb-0.5">Durasi</div>
          <div className="text-sm font-bold text-brand-gold">{leg.duration}</div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-lg bg-brand-ink border border-brand-ink-line">
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="text-lg">{from.icon}</span>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-brand-cream truncate">{from.name}</div>
            <div className="text-[10px] text-brand-cream/50 font-mono">{from.time}</div>
          </div>
        </div>
        <svg className="w-5 h-5 text-brand-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
        <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
          <div className="min-w-0 text-right">
            <div className="text-xs font-semibold text-brand-cream truncate">{to.name}</div>
            <div className="text-[10px] text-brand-cream/50 font-mono">{to.time}</div>
          </div>
          <span className="text-lg">{to.icon}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={from.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-brand-ink-card border border-brand-ink-line text-brand-cream/80 text-xs hover:border-brand-gold/50 hover:text-brand-gold transition-all"
        >
          📍 Start di Maps
        </a>
        <a
          href={to.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-brand-ink-card border border-brand-ink-line text-brand-cream/80 text-xs hover:border-brand-gold/50 hover:text-brand-gold transition-all"
        >
          📍 Finish di Maps
        </a>
      </div>
    </div>
  )
}
