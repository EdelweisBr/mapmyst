import { useState } from 'react'

const REGIONS = ['Europe', 'North America', 'South America', 'Asia', 'Africa', 'Oceania']

export default function HideForm({ objects, onCreate }) {
  const [form, setForm] = useState({
    object: 'compass',
    location: '',
    lat: '',
    lng: '',
    region: 'Europe',
    difficulty: 2,
    clue1: '',
    clue2: '',
    clue3: '',
  })
  const [saved, setSaved] = useState(false)
  const [errors, setErrors] = useState({})

  function validate() {
    const e = {}
    if (!form.location.trim()) e.location = 'Required'
    if (!form.lat || isNaN(Number(form.lat)) || Number(form.lat) < -90 || Number(form.lat) > 90)
      e.lat = 'Valid latitude (-90 to 90)'
    if (!form.lng || isNaN(Number(form.lng)) || Number(form.lng) < -180 || Number(form.lng) > 180)
      e.lng = 'Valid longitude (-180 to 180)'
    if (!form.clue1.trim()) e.clue1 = 'At least one clue is required'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    const clues = [form.clue1, form.clue2, form.clue3].filter(Boolean)
    onCreate({
      object: form.object,
      location: form.location.trim(),
      lat: Number(form.lat),
      lng: Number(form.lng),
      region: form.region,
      difficulty: Number(form.difficulty),
      clues,
    })
    setSaved(true)
  }

  function set(key, val) {
    setForm(prev => ({ ...prev, [key]: val }))
    setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  if (saved) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className="text-6xl mb-4">📍</div>
        <h2 className="text-2xl font-bold text-myst-gold mb-2">Object Hidden!</h2>
        <p className="text-gray-400 mb-6">Your hiding spot has been added to the world map.</p>
        <button
          onClick={() => setSaved(false)}
          className="px-6 py-2 bg-myst-accent hover:bg-violet-500 rounded-lg text-white font-semibold transition-colors"
        >
          Hide another
        </button>
      </div>
    )
  }

  const Field = ({ label, error, children }) => (
    <div>
      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-bold text-myst-gold">Hide an Object</h2>
        <p className="text-sm text-gray-400 mt-1">Choose a real public landmark and write clues for hunters.</p>
      </div>

      {/* Object picker */}
      <Field label="Object to hide">
        <div className="grid grid-cols-5 gap-2">
          {Object.entries(objects).map(([key, obj]) => (
            <button
              key={key}
              type="button"
              onClick={() => set('object', key)}
              className={`p-2 rounded-lg text-center text-xl border transition-colors ${
                form.object === key
                  ? 'border-myst-accent bg-myst-accent/20'
                  : 'border-myst-border bg-myst-dark hover:border-gray-500'
              }`}
              title={obj.name}
            >
              {obj.emoji}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Selected: <span className="text-white">{objects[form.object]?.name}</span>
          {' '}· <span className="capitalize text-myst-gold">{objects[form.object]?.rarity}</span>
        </p>
      </Field>

      {/* Location */}
      <Field label="Location name" error={errors.location}>
        <input
          value={form.location}
          onChange={e => set('location', e.target.value)}
          placeholder="e.g. Eiffel Tower"
          className="w-full bg-myst-dark border border-myst-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-myst-accent"
        />
      </Field>

      {/* Coordinates */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Latitude" error={errors.lat}>
          <input
            value={form.lat}
            onChange={e => set('lat', e.target.value)}
            placeholder="48.8584"
            className="w-full bg-myst-dark border border-myst-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-myst-accent"
          />
        </Field>
        <Field label="Longitude" error={errors.lng}>
          <input
            value={form.lng}
            onChange={e => set('lng', e.target.value)}
            placeholder="2.2945"
            className="w-full bg-myst-dark border border-myst-border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-myst-accent"
          />
        </Field>
      </div>
      <p className="text-xs text-gray-500 -mt-3">
        Tip: right-click any location in Google Maps → "What's here?" to copy coordinates.
      </p>

      {/* Region & Difficulty */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Region">
          <select
            value={form.region}
            onChange={e => set('region', e.target.value)}
            className="w-full bg-myst-dark border border-myst-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-myst-accent"
          >
            {REGIONS.map(r => <option key={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Difficulty">
          <select
            value={form.difficulty}
            onChange={e => set('difficulty', e.target.value)}
            className="w-full bg-myst-dark border border-myst-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-myst-accent"
          >
            <option value={1}>⭐ Easy</option>
            <option value={2}>⭐⭐ Medium</option>
            <option value={3}>⭐⭐⭐ Hard</option>
            <option value={4}>⭐⭐⭐⭐ Expert</option>
          </select>
        </Field>
      </div>

      {/* Clues */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Clues</label>
        {[1, 2, 3].map(n => (
          <div key={n}>
            <input
              value={form[`clue${n}`]}
              onChange={e => set(`clue${n}`, e.target.value)}
              placeholder={
                n === 1 ? 'Clue 1 — broad hint (required)' :
                n === 2 ? 'Clue 2 — more specific (optional)' :
                          'Clue 3 — nearly reveals it (optional)'
              }
              className={`w-full bg-myst-dark border rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-myst-accent ${
                n === 1 && errors.clue1 ? 'border-red-500' : 'border-myst-border'
              }`}
            />
            {n === 1 && errors.clue1 && <p className="text-red-400 text-xs mt-1">{errors.clue1}</p>}
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-myst-gold hover:bg-yellow-400 text-black font-bold rounded-lg transition-colors"
      >
        📍 Hide Object
      </button>
    </form>
  )
}
