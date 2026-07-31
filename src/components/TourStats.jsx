export default function TourStats({ legs }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {legs.map((leg, i) => (
        <div
          key={leg.id}
          className="group p-5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
              Leg {i + 1}
            </span>
            <span className="text-slate-600 text-xs">{leg.duration}</span>
          </div>
          <div className="text-sm font-semibold text-white mb-1">
            {leg.title.split(":")[1] || leg.title}
          </div>
          <div className="text-xs text-slate-500">{leg.distance}</div>
        </div>
      ))}
    </div>
  )
}
