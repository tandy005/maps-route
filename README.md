# RuteMaps - Touring Paguyuban Wong Ramek 🏍️

Web interaktif berbasis peta untuk rute touring **Paguyuban Wong Ramek** dengan 3 leg perjalanan:

1. **TPL (Taman Pinang Lestari)** → **Kediri**
2. **Kediri** → **JLS (Jalur Lintas Selatan)**
3. **JLS** → **TPL (kembali)**

## Tech Stack

- **React 18** + **Vite 5** - frontend modern & fast
- **Tailwind CSS 3** - styling utility-first
- **React-Leaflet** + **Leaflet** - peta interaktif (OpenStreetMap)
- No API key required (pakai tile OSM gratis)

## Fitur

- 🗺️ Peta interaktif dengan 21 waypoint asli dari Google Maps
- 📍 3 titik utama: TPL, Kediri, JLS (GP Cafe & Resto)
- 🛣️ 3 leg perjalanan dengan warna berbeda
- 💡 Tips & highlights per leg
- 📱 Responsive (mobile, tablet, desktop)
- 🎨 Dark theme dengan animasi
- ⌨️ Klik rute/pin untuk fokus ke leg tertentu

## Cara Menjalankan

```bash
npm install      # Install dependencies
npm run dev      # Dev server → http://localhost:5173
npm run build    # Build production → dist/
npm run preview  # Preview build
```

## Sumber Data

Rute diperoleh dari share link Google Maps:

- TPL → Kediri: `https://maps.app.goo.gl/zU1VaVP6XKZS3Fvw8`
- Kediri → JLS: `https://maps.app.goo.gl/tBt6JvGbvkHGE8UE8`
- JLS → TPL: `https://maps.app.goo.gl/3Cti1mprNMQZ6MMv6`

Koordinat waypoints diekstrak dari redirect URL Google Maps.

## Struktur Project

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Main app
├── index.css             # Global styles
├── data/
│   └── routeData.js      # Data rute & waypoints
└── components/
    ├── Header.jsx        # Header dengan app version dari package.json
    ├── Hero.jsx          # Landing section
    ├── TourMap.jsx       # Peta Leaflet interaktif
    ├── LegSelector.jsx   # Tombol pilih leg
    ├── LegDetails.jsx    # Detail per leg
    ├── TourStats.jsx     # Statistik ringkasan
    └── Footer.jsx
```

## Lisensi

Private project untuk Paguyuban Wong Ramek.
