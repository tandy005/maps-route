export default function TourStats({ legs }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {legs.map((leg, i) => (
        <div
          key={leg.id}
          className="group p-4 rounded-xl bg-brand-ink-card border border-brand-ink-line hover:border-brand-gold/40 transition-all duration-300 hover:shadow-gold-glow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="px-2 py-0.5 rounded-md bg-brand-gold/15 text-brand-gold border border-brand-gold/25 text-[10px] font-bold">
              Leg {i + 1}
            </span>
            <span className="text-[10px] text-brand-cream/40 font-mono">H{leg.day}</span>
          </div>
          <div className="text-xs font-semibold text-brand-cream mb-1 truncate">
            {(leg.title.split(":")[1] || leg.title).trim()}
          </div>
          <div className="flex items-center justify-between text-[10px] text-brand-cream/50">
            <span>{leg.distance}</span>
            <span className="font-mono">{leg.duration}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
