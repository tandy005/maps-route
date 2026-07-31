import { useEffect, useMemo } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet"
import L from "leaflet"

function createIcon(emoji, color) {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      background:${color}; width:42px; height:42px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:20px; box-shadow:0 0 20px ${color}80, 0 4px 12px rgba(0,0,0,0.4);
      border:3px solid white;
    ">${emoji}</div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -24],
  })
}

const legColors = ["#22c55e", "#3b82f6", "#f59e0b"]

function FlyTo({ coords }) {
  const map = useMap()
  useEffect(() => {
    if (coords) map.flyTo(coords, 11, { duration: 1 })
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
    ? data.points[activePoint]?.position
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
            opacity: activeLeg ? (activeLeg.id === leg.id ? 1 : 0.3) : 0.8,
            dashArray: activeLeg?.id === leg.id ? undefined : "10 6",
          }}
          eventHandlers={{
            click: () => onLegSelect(leg),
          }}
        />
      ))}

      {Object.entries(data.points).map(([key, point]) => {
        const isActive = activePoint === key
        return (
          <Marker
            key={key}
            position={point.position}
            icon={createIcon(point.icon, isActive ? "#f43f5e" : point.color)}
            eventHandlers={{
              click: () => onLegSelect(null, key),
            }}
          >
            <Popup className="custom-popup">
              <div className="text-sm">
                <div className="font-bold text-white mb-1">{point.name}</div>
                <div className="text-slate-400 text-xs">{point.fullName}</div>
                <div className="text-slate-500 text-xs">{point.description}</div>
              </div>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
