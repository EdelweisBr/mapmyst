# 🗺️ MapMyst

> A global mystery-hunting game where players hide virtual objects in real-world locations and write clues for others to find them.

---

## Concept

MapMyst is a **geo-guessing + collection game** built on real-world geography.

**Players can:**
- **Hide** a virtual object at any real public landmark, writing 1–3 clues
- **Hunt** hidden objects by reading clues and clicking on the world map
- **Collect** found objects into a personal inventory

**The core loop:**
```
Read clues → Reason about location → Click on map → Found / Try again
```

---

## How It Works

### Creating a Hiding Spot
1. Choose a virtual object (crown, compass, relic…)
2. Pick a **real, public landmark** (monument, park, UNESCO site)
3. Enter its coordinates (lat/lng)
4. Write 1–3 clues, from broad to specific

### Hunting Objects
1. Open the world map — mystery markers pulse across the globe
2. Click a marker to reveal its clues
3. Use **as few clues as possible** for maximum points
4. Click anywhere on the map to place your guess
5. Distance validation via **Haversine formula** — no API calls needed

### Tolerance by Difficulty
| Difficulty | Tolerance |
|------------|-----------|
| ⭐ Easy     | 80 km     |
| ⭐⭐ Medium  | 50 km     |
| ⭐⭐⭐ Hard   | 30 km     |
| ⭐⭐⭐⭐ Expert| 15 km     |

### Scoring
- Base: `100 pts × difficulty`
- Each extra clue revealed: `-25 pts` (minimum 25)
- Wrong guess: `0 pts`

---

## Object Types

| Object | Emoji | Rarity |
|--------|-------|--------|
| Crown | 👑 | Legendary |
| Relic | 🏺 | Legendary |
| Ancient Key | 🗝️ | Rare |
| Compass | 🧭 | Rare |
| Artifact | 🗿 | Rare |
| Gem | 💎 | Uncommon |
| Scroll | 📜 | Uncommon |
| Old Map | 🗺️ | Uncommon |
| Lantern | 🏮 | Common |
| Shield | 🛡️ | Common |

---

## Seed Content — 18 Initial Spots

Distributed across 6 regions (target: 100 per region at launch):

| Region | Spots (seed) | Target |
|--------|-------------|--------|
| Europe | 5 | 100 |
| South America | 3 | 100 |
| North America | 2 | 100 |
| Asia | 4 | 100 |
| Africa | 2 | 100 |
| Oceania | 2 | 100 |

---

## Tech Stack

| Layer | Technology | Cost |
|-------|-----------|------|
| Map rendering | [Leaflet.js](https://leafletjs.com/) + [OpenStreetMap](https://openstreetmap.org) | Free |
| Distance validation | Haversine formula (in-app) | Free |
| Geocoding | None needed — coords stored directly | Free |
| Frontend | React 18 + Vite | Free |
| Styling | Tailwind CSS | Free |

> **No Google Maps API required.** Location validation is done purely by comparing lat/lng coordinates — zero external API calls per guess.

---

## Project Structure

```
MapMyst/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── src/
    ├── App.jsx              # Global state, game logic, routing
    ├── index.css
    ├── components/
    │   ├── WorldMap.jsx     # Leaflet map, markers, guess mode
    │   ├── HuntPanel.jsx    # Clue panel, result display
    │   ├── HideForm.jsx     # Create hiding spot form
    │   └── Collection.jsx   # Player's collected objects
    └── data/
        └── spots.js         # Seed data (objects + hiding spots)
```

---

## Running Locally

```bash
cd MapMyst
npm install
npm run dev
# → http://localhost:5173
```

---

## Content Rules (Moderation)

To keep the game safe and playable:

✅ Allowed locations:
- UNESCO World Heritage sites
- Public monuments and landmarks
- National parks and natural wonders
- Major city squares and plazas

❌ Not allowed:
- Private residences
- Military zones
- Dangerous or inaccessible locations
- Locations without a verifiable name

---

## Planned Features

See [Implementation Plan](#implementation-plan) below.

---

## Implementation Plan

### Phase 1 — Core Prototype ✅ (current)
- [x] World map with Leaflet + OpenStreetMap
- [x] Mystery markers with pulse animation
- [x] Clue panel (reveal clues one by one)
- [x] Guess mode — click map to guess location
- [x] Distance validation via Haversine
- [x] Result display (correct/wrong + distance shown)
- [x] Object collection with rarity tiers
- [x] Hide object form (create new spots)
- [x] 18 seed hiding spots across 6 regions
- [x] Scoring system (points based on clues used × difficulty)

### Phase 2 — Content & Polish
- [ ] Expand seed spots to 100 per region (600 total)
- [ ] Geographic distribution algorithm (prevent Europe/US clustering)
- [ ] Filter spots by region, difficulty, object rarity
- [ ] Map clustering for dense areas (Leaflet.markercluster)
- [ ] Animated result screen (confetti on find)
- [ ] "Story mode" — objects with historical context text
- [ ] `.gitignore`, deployment config

### Phase 3 — Persistence & Accounts
- [ ] Backend / database (spots, users, collections)
- [ ] User authentication (login/register)
- [ ] Persistent collection saved per user
- [ ] Leaderboard (most objects found, best scores)
- [ ] Creator reputation system (Master Clue Maker, etc.)

### Phase 4 — Social & Multiplayer
- [ ] User-submitted spots go through moderation queue
- [ ] Rating system for spots (quality of clues)
- [ ] Seasonal events ("Crown Hunt Week")
- [ ] Daily challenge — one mystery spot everyone solves that day
- [ ] Share a result card (image with spot + score)

### Phase 5 — Growth
- [ ] Mobile-responsive layout
- [ ] PWA (installable on phone)
- [ ] Achievements and badges
- [ ] Themed collections ("Wonders of the World", "Ancient Ruins")
- [ ] AI-assisted clue generation (Claude API)

---

## Geographic Distribution Strategy

To prevent 90% of content ending up in Europe/USA, spots will be distributed using a **regional quota system**:

1. Hard quota: minimum 100 spots per region
2. Secondary quota: minimum 10 spots per country with a UNESCO site
3. New user-created spots: weighted to under-represented regions
4. Dashboard for admins showing density heatmap

---

*Built with ❤️ — MapMyst, 2026*
