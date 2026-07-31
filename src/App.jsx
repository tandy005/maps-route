import { useState } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import TourMap from "./components/TourMap"
import LegSelector from "./components/LegSelector"
import LegDetails from "./components/LegDetails"
import TourStats from "./components/TourStats"
import Footer from "./components/Footer"
import routeData from "./data/routeData"

export default function App() {
  const [activeLeg, setActiveLeg] = useState(routeData.legs[0])
  const [activePoint, setActivePoint] = useState(null)

  const handleLegSelect = (leg, pointId) => {
    if (pointId) {
      setActivePoint(pointId)
      const legForPoint = routeData.legs.find(
        (l) => l.from === pointId || l.to === pointId
      )
      if (legForPoint) setActiveLeg(legForPoint)
    } else if (leg) {
      setActivePoint(null)
      setActiveLeg(leg)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <Hero />

      <section id="rute" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            🗺️ Peta Interaktif
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3 text-white">
            Rute Perjalanan
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Klik rute di peta atau pilih leg di bawah untuk melihat detail perjalanan
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <div className="h-[500px] lg:h-[600px] rounded-xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-blue-900/10">
              <TourMap
                data={routeData}
                activeLeg={activeLeg}
                activePoint={activePoint}
                onLegSelect={handleLegSelect}
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                { color: "#22c55e", label: "Leg 1: TPL → Kediri" },
                { color: "#3b82f6", label: "Leg 2: Kediri → JLS" },
                { color: "#f59e0b", label: "Leg 3: JLS → TPL" },
              ].map((l, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/60 text-xs text-slate-400 border border-slate-700/50"
                >
                  <span className="w-3 h-3 rounded-full" style={{ background: l.color }} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <LegSelector
              legs={routeData.legs}
              activeLeg={activeLeg}
              onSelect={(leg) => { setActiveLeg(leg); setActivePoint(null) }}
            />

            <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50">
              <LegDetails leg={activeLeg} points={routeData.points} />
            </div>

            <div className="p-5 rounded-xl bg-slate-800/40 border border-slate-700/50">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                📍 Titik Penting
              </div>
              <div className="space-y-2">
                {Object.entries(routeData.points).map(([key, p]) => (
                  <button
                    key={key}
                    onClick={() => handleLegSelect(null, key)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-left ${
                      activePoint === key
                        ? "bg-rose-500/10 border border-rose-500/30"
                        : "bg-slate-800/30 border border-slate-700/20 hover:border-slate-600/50"
                    }`}
                  >
                    <span className="text-xl">{p.icon}</span>
                    <div>
                      <div className="text-sm font-medium text-white">{p.name}</div>
                      <div className="text-xs text-slate-500">{p.fullName}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="detail" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-medium px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
            📋 Detail Lengkap
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3 text-white">
            Ringkasan Perjalanan
          </h2>
        </div>

        <TourStats legs={routeData.legs} />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {routeData.legs.map((leg, i) => (
            <div
              key={leg.id}
              className="p-6 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: ["#22c55e","#3b82f6","#f59e0b"][i] }}>
                  {i + 1}
                </span>
                <span className="text-sm font-semibold text-white">{leg.title}</span>
              </div>
              <div className="text-xs text-slate-500 mb-4">{leg.description}</div>

              <div className="mb-3">
                <div className="text-xs font-semibold text-slate-500 mb-1.5">🚩 Highlights</div>
                <div className="flex flex-wrap gap-1.5">
                  {leg.highlights.map((h, j) => (
                    <span key={j} className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-xs">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5">💡 Tips</div>
                {leg.tips.map((t, j) => (
                  <div key={j} className="text-xs text-slate-400 leading-relaxed">• {t}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-blue-500/20">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">⚠️</span>
            <h3 className="text-lg font-bold text-white">Catatan Penting</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>• Pastikan kondisi motor prima sebelum touring</li>
            <li>• Bawa perlengkapan darurat dan P3K</li>
            <li>• Tetap jaga formasi konvoi sepanjang perjalanan</li>
            <li>• Hormati pengguna jalan lain dan patuhi rambu</li>
            <li>• Komunikasi via HT/group chat selama perjalanan</li>
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  )
}
