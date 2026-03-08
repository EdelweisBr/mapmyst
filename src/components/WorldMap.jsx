import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'

// Fix Leaflet default icon path broken by Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function mysteryIcon(emoji, found) {
  return L.divIcon({
    html: `
      <div style="
        position:relative;
        width:36px; height:36px;
        display:flex; align-items:center; justify-content:center;
      ">
        <div style="
          position:absolute; inset:0; border-radius:50%;
          background:${found ? '#22c55e' : '#7c6af7'};
          opacity:0.25;
          animation: ${found ? 'none' : 'pulse-ring 1.6s ease-out infinite'};
        "></div>
        <div style="
          width:30px; height:30px; border-radius:50%;
          background:${found ? '#166534' : '#1a1f2e'};
          border: 2px solid ${found ? '#22c55e' : '#7c6af7'};
          display:flex; align-items:center; justify-content:center;
          font-size:14px; cursor:pointer;
          box-shadow: 0 0 8px ${found ? '#22c55e66' : '#7c6af766'};
        ">${found ? emoji : '❓'}</div>
      </div>
    `,
    className: '',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  })
}

function guessIcon() {
  return L.divIcon({
    html: `<div style="
      width:20px; height:20px; border-radius:50%;
      background:#f5c842; border:3px solid #fff;
      box-shadow:0 0 10px #f5c842;
    "></div>`,
    className: '',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  })
}

function correctIcon() {
  return L.divIcon({
    html: `<div style="
      width:22px; height:22px; border-radius:50%;
      background:#22c55e; border:3px solid #fff;
      box-shadow:0 0 12px #22c55e;
    "></div>`,
    className: '',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  })
}

export default function WorldMap({ spots, objects, collection, activeSpot, onSpotClick, onGuess, guessMode }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef({})
  const guessMarkerRef = useRef(null)
  const correctMarkerRef = useRef(null)
  const lineRef = useRef(null)
  const [cursor, setCursor] = useState('grab')

  // Init map once
  useEffect(() => {
    if (mapInstanceRef.current) return

    const map = L.map(mapRef.current, {
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 12,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  // Update markers when spots/collection change
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    // Remove old markers
    Object.values(markersRef.current).forEach(m => m.remove())
    markersRef.current = {}

    spots.forEach(spot => {
      const found = collection.some(c => c.id === spot.id)
      const obj = objects[spot.object]
      const marker = L.marker([spot.lat, spot.lng], {
        icon: mysteryIcon(obj?.emoji ?? '❓', found),
      }).addTo(map)

      marker.on('click', () => {
        if (!guessMode) onSpotClick(spot)
      })

      markersRef.current[spot.id] = marker
    })
  }, [spots, collection, guessMode])

  // Guess mode click handler
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    function handleMapClick(e) {
      if (!guessMode) return
      onGuess(e.latlng.lat, e.latlng.lng)
    }

    map.on('click', handleMapClick)
    setCursor(guessMode ? 'crosshair' : 'grab')

    return () => map.off('click', handleMapClick)
  }, [guessMode, onGuess])

  // Show guess result markers and line
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    // Clean previous result visuals
    guessMarkerRef.current?.remove()
    correctMarkerRef.current?.remove()
    lineRef.current?.remove()

    if (!activeSpot?.result) return

    const { guessLat, guessLng, correct } = activeSpot.result

    guessMarkerRef.current = L.marker([guessLat, guessLng], { icon: guessIcon() })
      .addTo(map)
      .bindTooltip('Your guess', { permanent: true, direction: 'top' })

    if (!correct) {
      correctMarkerRef.current = L.marker([activeSpot.lat, activeSpot.lng], { icon: correctIcon() })
        .addTo(map)
        .bindTooltip(activeSpot.location, { permanent: true, direction: 'top' })

      lineRef.current = L.polyline(
        [[guessLat, guessLng], [activeSpot.lat, activeSpot.lng]],
        { color: '#f5c842', weight: 2, dashArray: '6 4', opacity: 0.8 }
      ).addTo(map)

      map.fitBounds(lineRef.current.getBounds(), { padding: [60, 60] })
    } else {
      map.setView([activeSpot.lat, activeSpot.lng], 8, { animate: true })
    }
  }, [activeSpot?.result])

  return (
    <div className="relative flex-1">
      {guessMode && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] bg-myst-gold text-black text-sm font-bold px-4 py-2 rounded-full shadow-lg pointer-events-none">
          🎯 Click anywhere on the map to place your guess
        </div>
      )}
      <div
        ref={mapRef}
        style={{ height: '100%', width: '100%', cursor }}
      />
    </div>
  )
}
