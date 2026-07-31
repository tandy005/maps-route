export default function LegDetails({ leg, points }) {
  if (!leg) return null

  const from = points[leg.from]
  const to = points[leg.to]

  return (
    <div className="animate-slide-in space-y-4">
      <h3 className="text-xl font-bold text-white">{leg.title}</h3>
      <p className="text-slate-400 text-sm">{leg.description}</p>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-xs text-slate-500 mb-1">Jarak</div>
          <div className="text-lg font-bold text-white">{leg.distance}</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-xs text-slate-500 mb-1">Estimasi</div>
          <div className="text-lg font-bold text-white">{leg.duration}</div>
        </div>
      </div>

      <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/40 border border-slate-700/30">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">{from.icon}</span>
          <span className="text-sm font-medium text-white">{from.name}</span>
        </div>
        <svg className="w-6 h-6 text-slate-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
        <div className="flex items-center gap-1.5">
          <span className="text-lg">{to.icon}</span>
          <span className="text-sm font-medium text-white">{to.name}</span>
        </div>
      </div>

      {leg.highlights && leg.highlights.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Highlights</div>
          <div className="flex flex-wrap gap-2">
            {leg.highlights.map((h, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs border border-amber-500/20">
                ✨ {h}
              </span>
            ))}
          </div>
        </div>
      )}

      {leg.tips && leg.tips.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tips Perjalanan</div>
          <ul className="space-y-1.5">
            {leg.tips.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                <span className="text-green-400 mt-0.5">💡</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
