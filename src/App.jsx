import { useState } from "react"
import Header from "./components/Header"
import Banner from "./components/Banner"
import Hero from "./components/Hero"
import TourMap from "./components/TourMap"
import LegSelector from "./components/LegSelector"
import LegDetails from "./components/LegDetails"
import TourStats from "./components/TourStats"
import Timeline from "./components/Timeline"
import Footer from "./components/Footer"
import routeData from "./data/routeData"

export default function App() {
  const [activeLeg, setActiveLeg] = useState(routeData.legs[0])
  const [activePoint, setActivePoint] = useState(null)
  const [dayFilter, setDayFilter] = useState(null)

  const pointsById = Object.fromEntries(routeData.locations.map((l) => [l.id, l]))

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
    <div className="min-h-screen bg-brand-ink text-brand-cream">
      <Header />
      <Banner />
      <Hero />

      <section id="rute" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 tracking-widest">
            🗺️ PETA INTERAKTIF
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mt-4 mb-3 text-brand-cream tracking-wide">
            RUTE PERJALANAN
          </h2>
          <p className="text-brand-cream/60 max-w-xl mx-auto text-sm">
            Klik pin atau rute di peta untuk fokus. Klik link "Maps" untuk buka langsung di Google Maps.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3">
            <div className="h-[500px] lg:h-[600px] rounded-xl overflow-hidden border-2 border-brand-gold/30 shadow-gold-glow">
              <TourMap
                data={routeData}
                activeLeg={activeLeg}
                activePoint={activePoint}
                onLegSelect={handleLegSelect}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {[
                "#D4A04A", "#E8C36A", "#A07A2E", "#D4A04A",
                "#E8C36A", "#A07A2E", "#D4A04A",
              ].map((c, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-ink-card text-[10px] text-brand-cream/60 border border-brand-ink-line"
                >
                  <span className="w-2 h-2 rounded-full" style={{ background: c }} />
                  Leg {i + 1}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-xl bg-brand-ink-card border border-brand-ink-line">
              <LegSelector
                legs={routeData.legs}
                activeLeg={activeLeg}
                onSelect={(leg) => { setActiveLeg(leg); setActivePoint(null) }}
                dayFilter={dayFilter}
                setDayFilter={setDayFilter}
              />
            </div>

            <div className="p-4 rounded-xl bg-brand-ink-card border border-brand-ink-line">
              <LegDetails leg={activeLeg} points={pointsById} />
            </div>

            <div className="p-4 rounded-xl bg-brand-ink-card border border-brand-ink-line">
              <div className="text-[10px] font-semibold text-brand-cream/60 uppercase tracking-widest mb-3">
                📍 Semua Lokasi
              </div>
              <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                {routeData.locations.map((p) => (
                  <a
                    key={p.id}
                    href={p.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-2 p-2 rounded-lg transition-all duration-200 text-left w-full ${
                      activePoint === p.id
                        ? "bg-rose-500/10 border border-rose-500/40"
                        : "bg-brand-ink border border-brand-ink-line hover:border-brand-gold/40"
                    }`}
                  >
                    <span className="text-base">{p.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-semibold text-brand-cream truncate">{p.name}</div>
                      <div className="text-[9px] text-brand-cream/40 font-mono">{p.time}</div>
                    </div>
                    <span className="text-[10px] text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="jadwal" className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 tracking-widest">
            📋 JADWAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mt-4 mb-3 text-brand-cream tracking-wide">
            TIMELINE PERJALANAN
          </h2>
        </div>

        <Timeline locations={routeData.locations} legs={routeData.legs} />
      </section>

      <section id="detail" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 tracking-widest">
            📋 DETAIL LENGKAP
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mt-4 mb-3 text-brand-cream tracking-wide">
            RINGKASAN LEG
          </h2>
        </div>

        <TourStats legs={routeData.legs} />

        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-brand-gold/10 to-brand-gold/5 border border-brand-gold/30">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">⚠️</span>
            <h3 className="text-lg font-display font-bold text-brand-gold tracking-wide">
              CATATAN PENTING
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 text-xs text-brand-cream/70">
            <div className="space-y-1.5">
              <p>• Pastikan kondisi motor prima sebelum touring</p>
              <p>• Bawa SIM, STNK, dan dokumen lengkap</p>
              <p>• Bawa jas hujan & pakaian hangat (malam)</p>
            </div>
            <div className="space-y-1.5">
              <p>• Tetap jaga formasi konvoi sepanjang perjalanan</p>
              <p>• Komunikasi via HT / group chat</p>
              <p>• Patuhi rambu lalu lintas & istirahat cukup</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
