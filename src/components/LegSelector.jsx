export default function LegSelector({ legs, activeLeg, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3">
      {legs.map((leg, i) => (
        <button
          key={leg.id}
          onClick={() => onSelect(leg)}
          className={`group relative px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
            activeLeg?.id === leg.id
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
              : "bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/80 border border-slate-700/50 hover:border-slate-600"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${activeLeg?.id === leg.id ? "bg-white" : "bg-slate-600"}`} />
            Leg {i + 1}
          </span>
          <span className="block text-xs mt-0.5 opacity-60">
            {leg.title.split(":")[1] || leg.title}
          </span>
        </button>
      ))}
    </div>
  )
}
