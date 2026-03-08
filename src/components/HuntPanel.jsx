const DIFFICULTY_STARS = { 1: '⭐', 2: '⭐⭐', 3: '⭐⭐⭐', 4: '⭐⭐⭐⭐' }
const RARITY_COLOR = {
  common:    'text-gray-400',
  uncommon:  'text-green-400',
  rare:      'text-blue-400',
  legendary: 'text-myst-gold',
}

export default function HuntPanel({ spot, objects, onRevealClue, onEnterGuessMode, onClose }) {
  const obj = objects[spot.object]
  const result = spot.result
  const allCluesRevealed = spot.cluesRevealed >= spot.clues.length

  return (
    <div className="w-80 shrink-0 bg-myst-card border-l border-myst-border flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-myst-border">
        <span className="text-sm text-gray-400 font-medium">Mystery Object</span>
        <button onClick={onClose} className="text-gray-500 hover:text-white text-lg leading-none">✕</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Object card */}
        <div className="bg-myst-dark rounded-lg p-4 text-center border border-myst-border">
          <div className="text-5xl mb-2">
            {result?.correct ? obj?.emoji : '❓'}
          </div>
          <div className={`text-sm font-semibold ${RARITY_COLOR[obj?.rarity] ?? 'text-gray-400'}`}>
            {result?.correct ? obj?.name : '???'}
          </div>
          <div className="text-xs text-gray-500 mt-1 capitalize">{obj?.rarity}</div>
          <div className="text-xs text-gray-500 mt-1">{DIFFICULTY_STARS[spot.difficulty]}</div>
          <div className="text-xs text-gray-500">by {spot.author}</div>
        </div>

        {/* Clues */}
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Clues</h3>
          <div className="space-y-2">
            {spot.clues.map((clue, i) => (
              <div
                key={i}
                className={`rounded-lg px-3 py-2 text-sm transition-all ${
                  i < spot.cluesRevealed
                    ? 'bg-myst-border text-gray-200'
                    : 'bg-myst-dark border border-dashed border-myst-border text-gray-600'
                }`}
              >
                {i < spot.cluesRevealed ? (
                  <span><span className="text-myst-gold mr-1">{i + 1}.</span>{clue}</span>
                ) : (
                  <span>Clue {i + 1} — hidden</span>
                )}
              </div>
            ))}
          </div>

          {!allCluesRevealed && !result && (
            <button
              onClick={onRevealClue}
              className="mt-2 w-full text-xs text-myst-accent hover:text-white border border-myst-accent hover:bg-myst-accent rounded px-3 py-1.5 transition-colors"
            >
              Reveal next clue
            </button>
          )}
        </div>

        {/* Result */}
        {result && (
          <div className={`rounded-lg p-4 text-center border ${
            result.correct
              ? 'bg-green-950 border-green-700'
              : 'bg-red-950 border-red-800'
          }`}>
            <div className="text-2xl mb-1">{result.correct ? '🎉' : '❌'}</div>
            <div className="font-bold text-sm">
              {result.correct ? 'Found it!' : 'Not quite...'}
            </div>
            {!result.correct && (
              <div className="text-xs text-gray-400 mt-1">
                You were <span className="text-white font-bold">{result.dist} km</span> away
              </div>
            )}
            {result.correct && (
              <>
                <div className="text-xs text-gray-300 mt-1">{spot.location}</div>
                <div className="text-xs text-myst-gold font-bold mt-1">+{result.points} pts</div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Footer action */}
      {!result && (
        <div className="p-4 border-t border-myst-border">
          <button
            onClick={onEnterGuessMode}
            disabled={spot.guessMode}
            className={`w-full py-2 rounded-lg font-semibold text-sm transition-colors ${
              spot.guessMode
                ? 'bg-myst-gold text-black cursor-not-allowed opacity-70'
                : 'bg-myst-accent hover:bg-violet-500 text-white'
            }`}
          >
            {spot.guessMode ? '🎯 Click the map to guess…' : 'Make a guess on the map'}
          </button>
        </div>
      )}
    </div>
  )
}
