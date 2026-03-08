import { useState } from 'react'
import WorldMap from './components/WorldMap'
import HuntPanel from './components/HuntPanel'
import HideForm from './components/HideForm'
import Collection from './components/Collection'
import { SPOTS, OBJECTS } from './data/spots'

const VIEWS = { MAP: 'map', HUNT: 'hunt', HIDE: 'hide', COLLECTION: 'collection' }

// Distance in km between two lat/lng points (Haversine)
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

// Tolerance in km based on difficulty
const TOLERANCE = { 1: 80, 2: 50, 3: 30, 4: 15 }

export default function App() {
  const [view, setView] = useState(VIEWS.MAP)
  const [spots, setSpots] = useState(SPOTS)
  const [activeSpot, setActiveSpot] = useState(null)
  const [collection, setCollection] = useState([])
  const [player] = useState({ name: 'Explorer', score: 0 })

  // Hunt: open a mystery spot
  function openSpot(spot) {
    setActiveSpot({ ...spot, cluesRevealed: 1, guessMode: false, result: null })
    setView(VIEWS.HUNT)
  }

  // Hunt: reveal next clue (costs points later)
  function revealClue() {
    setActiveSpot(prev => ({
      ...prev,
      cluesRevealed: Math.min(prev.cluesRevealed + 1, prev.clues.length),
    }))
  }

  // Hunt: player clicked on map to guess
  function submitGuess(lat, lng) {
    const dist = distanceKm(lat, lng, activeSpot.lat, activeSpot.lng)
    const tolerance = TOLERANCE[activeSpot.difficulty] ?? 50
    const correct = dist <= tolerance
    const pointsEarned = correct
      ? Math.max(100 - (activeSpot.cluesRevealed - 1) * 25, 25) * activeSpot.difficulty
      : 0

    setActiveSpot(prev => ({
      ...prev,
      guessMode: false,
      result: { correct, dist: Math.round(dist), points: pointsEarned, guessLat: lat, guessLng: lng },
    }))

    if (correct) {
      setCollection(prev => {
        if (prev.find(c => c.id === activeSpot.id)) return prev
        return [...prev, { ...activeSpot, foundAt: Date.now() }]
      })
      setSpots(prev =>
        prev.map(s =>
          s.id === activeSpot.id ? { ...s, foundBy: [...s.foundBy, player.name] } : s
        )
      )
    }
  }

  // Hide: player creates a new spot
  function createSpot(newSpot) {
    const id = `user-${Date.now()}`
    setSpots(prev => [...prev, { ...newSpot, id, author: player.name, foundBy: [] }])
    setView(VIEWS.MAP)
  }

  return (
    <div className="flex flex-col h-screen bg-myst-dark text-gray-100">
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-4 py-2 bg-myst-card border-b border-myst-border z-10 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🗺️</span>
          <h1 className="text-xl font-bold text-myst-gold tracking-wide">MapMyst</h1>
        </div>

        <nav className="flex gap-1">
          {[
            { id: VIEWS.MAP,        label: 'Hunt',       icon: '🔍' },
            { id: VIEWS.HIDE,       label: 'Hide',       icon: '📍' },
            { id: VIEWS.COLLECTION, label: 'Collection', icon: '📦' },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => { setView(id); setActiveSpot(null) }}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                view === id
                  ? 'bg-myst-accent text-white'
                  : 'text-gray-400 hover:text-white hover:bg-myst-border'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </nav>

        <div className="text-sm text-gray-400">
          <span className="text-myst-gold font-bold">{collection.length}</span> found
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex flex-1 overflow-hidden">
        {/* World map always renders so Leaflet doesn't re-mount */}
        <div className={`${view === VIEWS.COLLECTION || view === VIEWS.HIDE ? 'hidden' : 'flex'} flex-1`}>
          <WorldMap
            spots={spots}
            objects={OBJECTS}
            collection={collection}
            activeSpot={activeSpot}
            onSpotClick={openSpot}
            onGuess={submitGuess}
            guessMode={activeSpot?.guessMode ?? false}
          />
        </div>

        {/* Side panel for Hunt */}
        {view === VIEWS.HUNT && activeSpot && (
          <HuntPanel
            spot={activeSpot}
            objects={OBJECTS}
            onRevealClue={revealClue}
            onEnterGuessMode={() => setActiveSpot(prev => ({ ...prev, guessMode: true }))}
            onClose={() => { setView(VIEWS.MAP); setActiveSpot(null) }}
          />
        )}

        {/* Hide form */}
        {view === VIEWS.HIDE && (
          <div className="flex-1 overflow-auto p-6">
            <HideForm objects={OBJECTS} onCreate={createSpot} />
          </div>
        )}

        {/* Collection */}
        {view === VIEWS.COLLECTION && (
          <div className="flex-1 overflow-auto p-6">
            <Collection items={collection} objects={OBJECTS} />
          </div>
        )}
      </main>
    </div>
  )
}
