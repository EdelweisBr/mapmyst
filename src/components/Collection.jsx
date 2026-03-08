const RARITY_COLOR = {
  common:    'border-gray-600 text-gray-400',
  uncommon:  'border-green-700 text-green-400',
  rare:      'border-blue-700 text-blue-400',
  legendary: 'border-yellow-600 text-myst-gold',
}

const RARITY_BG = {
  common:    'bg-gray-900',
  uncommon:  'bg-green-950',
  rare:      'bg-blue-950',
  legendary: 'bg-yellow-950',
}

export default function Collection({ items, objects }) {
  if (!items.length) {
    return (
      <div className="text-center py-20 text-gray-500">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-xl font-semibold text-gray-400">Your collection is empty</h2>
        <p className="text-sm mt-2">Hunt for objects on the map to start collecting.</p>
      </div>
    )
  }

  // Group by rarity
  const byRarity = { legendary: [], rare: [], uncommon: [], common: [] }
  items.forEach(item => {
    const rarity = objects[item.object]?.rarity ?? 'common'
    byRarity[rarity].push(item)
  })

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-xl font-bold text-myst-gold">My Collection</h2>
        <p className="text-sm text-gray-400 mt-1">{items.length} object{items.length !== 1 ? 's' : ''} found</p>
      </div>

      {Object.entries(byRarity).map(([rarity, group]) => {
        if (!group.length) return null
        return (
          <div key={rarity}>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 capitalize">
              {rarity}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {group.map(item => {
                const obj = objects[item.object]
                const colorClass = RARITY_COLOR[rarity]
                const bgClass = RARITY_BG[rarity]
                return (
                  <div
                    key={item.id}
                    className={`${bgClass} border ${colorClass.split(' ')[0]} rounded-xl p-4 text-center`}
                  >
                    <div className="text-4xl mb-2">{obj?.emoji}</div>
                    <div className="text-sm font-semibold text-white">{obj?.name}</div>
                    <div className={`text-xs mt-1 ${colorClass.split(' ')[1]}`}>
                      {rarity}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 truncate" title={item.location}>
                      📍 {item.location}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
