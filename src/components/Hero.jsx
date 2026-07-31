export default function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.1),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <span className="inline-block text-sm font-medium px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
            🏍️ Paguyuban Wong Ramek
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
              Touring
            </span>
            <br />
            <span className="text-white">Jalur Lintas Selatan</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Perjalanan seru touring dari TPL ke Kediri, lanjut ke Jalur Lintas Selatan, dan kembali lagi. Nikmati rute terbaik bersama keluarga Wong Ramek!
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#rute"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/30"
            >
              🗺️ Lihat Rute
            </a>
            <a
              href="#detail"
              className="px-8 py-3.5 rounded-xl bg-slate-800 text-slate-300 font-semibold border border-slate-700 hover:bg-slate-700 hover:text-white transition-all"
            >
              📋 Detail Perjalanan
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { label: "Rute", value: "3 Leg", icon: "🛣️" },
              { label: "Total Jarak", value: "~350 km", icon: "📏" },
              { label: "Estimasi", value: "8-10 Jam", icon: "⏱️" },
              { label: "Waypoint", value: "21 Titik", icon: "📍" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse-slow">
        <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
