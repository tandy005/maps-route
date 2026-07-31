import { useEffect, useMemo } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet"
import L from "leaflet"

function createIcon(emoji, color) {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      background:${color}; width:44px; height:44px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:20px; box-shadow:0 0 20px ${color}80, 0 4px 12px rgba(0,0,0,0.5);
      border:3px solid #0A0A0A;
    ">${emoji}</div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -24],
  })
}

const legColors = [
  "#D4A04A", "#E8C36A", "#A07A2E", "#D4A04A",
  "#E8C36A", "#A07A2E", "#D4A04A",
]

function FlyTo({ coords }) {
  const map = useMap()
  useEffect(() => {
    if (coords) map.flyTo(coords, 12, { duration: 1 })
  }, [coords, map])
  return null
}

export default function TourMap({ data, activeLeg, onLegSelect, activePoint }) {
  const bounds = useMemo(() => {
    const allCoords = data.legs.flatMap((leg) => leg.waypoints)
    if (allCoords.length === 0) return null
    return L.latLngBounds(allCoords.map((c) => L.latLng(c[0], c[1])))
  }, [data])

  const flyTo = activePoint
    ? data.locations.find((l) => l.id === activePoint)?.position
    : activeLeg
    ? activeLeg.waypoints[Math.floor(activeLeg.waypoints.length / 2)]
    : null

  return (
    <MapContainer
      center={data.mapCenter}
      zoom={data.mapZoom}
      scrollWheelZoom={true}
      className="w-full h-full rounded-xl"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {flyTo && <FlyTo coords={flyTo} />}

      {data.legs.map((leg, i) => (
        <Polyline
          key={leg.id}
          positions={leg.waypoints}
          pathOptions={{
            color: legColors[i],
            weight: activeLeg?.id === leg.id ? 5 : 3,
            opacity: activeLeg ? (activeLeg.id === leg.id ? 1 : 0.25) : 0.85,
            dashArray: activeLeg?.id === leg.id ? undefined : "10 6",
          }}
          eventHandlers={{
            click: () => onLegSelect(leg),
          }}
        />
      ))}

      {data.locations.map((point) => {
        const isActive = activePoint === point.id
        return (
          <Marker
            key={point.id}
            position={point.position}
            icon={createIcon(point.icon, isActive ? "#F43F5E" : point.color)}
            eventHandlers={{
              click: () => onLegSelect(null, point.id),
            }}
          >
            <Popup className="custom-popup" maxWidth={260}>
              <div className="text-sm">
                <div className="font-bold text-brand-gold mb-0.5">{point.name}</div>
                <div className="text-brand-cream/90 text-xs mb-1">{point.fullName}</div>
                <div className="text-brand-cream/60 text-[11px] mb-2">{point.address}</div>
                <div className="flex items-center gap-2 text-[11px] mb-2">
                  <span className="px-2 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/30 font-mono">
                    {point.time}
                  </span>
                  <span className="text-brand-cream/50">{point.duration}</span>
                </div>
                <a
                  href={point.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-brand-gold hover:text-brand-gold-light font-medium"
                >
                  📍 Buka di Google Maps →
                </a>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
