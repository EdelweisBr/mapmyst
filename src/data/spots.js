export const OBJECTS = {
  crown:    { emoji: '👑', name: 'Crown',       rarity: 'legendary' },
  compass:  { emoji: '🧭', name: 'Compass',     rarity: 'rare' },
  key:      { emoji: '🗝️',  name: 'Ancient Key', rarity: 'rare' },
  scroll:   { emoji: '📜', name: 'Scroll',      rarity: 'uncommon' },
  gem:      { emoji: '💎', name: 'Gem',         rarity: 'uncommon' },
  relic:    { emoji: '🏺', name: 'Relic',       rarity: 'legendary' },
  artifact: { emoji: '🗿', name: 'Artifact',    rarity: 'rare' },
  map:      { emoji: '🗺️',  name: 'Old Map',    rarity: 'uncommon' },
  lantern:  { emoji: '🏮', name: 'Lantern',     rarity: 'common' },
  shield:   { emoji: '🛡️',  name: 'Shield',     rarity: 'common' },
}

export const SPOTS = [

  // ── EUROPE ─────────────────────────────────────────────────────────────

  {
    id: 'tower-of-london',
    object: 'crown', location: 'Tower of London', lat: 51.5081, lng: -0.0759,
    region: 'Europe', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A fortress on the river where kings kept their most precious secrets.',
      'Enemies of the crown — including queens — vanished behind these walls.',
      'The Crown Jewels have been guarded here for centuries.',
    ],
    discovery: 'Founded by William the Conqueror in 1066 as a symbol of Norman power, the Tower of London has served as a royal palace, a prison, and an armoury. Among its most famous prisoners were Anne Boleyn and Sir Thomas More, both executed on Tower Green. The Yeomen Warders — nicknamed Beefeaters — have guarded it since the 15th century, and legend holds that if the Tower\'s ravens ever leave, the kingdom will fall.',
  },

  {
    id: 'colosseum',
    object: 'relic', location: 'Colosseum', lat: 41.8902, lng: 12.4922,
    region: 'Europe', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'An oval arena of stone where the crowd decided life and death.',
      'Up to 80,000 spectators watched battles beneath a retractable linen roof.',
      'It stands in the heart of the Eternal City, damaged by earthquakes and plundered for centuries.',
    ],
    discovery: 'Completed in 80 AD under Emperor Titus, the Colosseum is the largest amphitheatre ever built. Its complex underground — the hypogeum — contained cages, pulleys and trapdoors that could deliver wild animals directly onto the arena floor. After the fall of Rome it was used as a fortress, a quarry and even a cemetery before becoming the world\'s most visited monument.',
  },

  {
    id: 'stonehenge',
    object: 'artifact', location: 'Stonehenge', lat: 51.1789, lng: -1.8262,
    region: 'Europe', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'A circle of giants standing silently on an English plain for five thousand years.',
      'At midsummer, the sun rises perfectly through its great arch.',
      'The bluestones were dragged here from mountains over 250 km away — no one is certain how.',
    ],
    discovery: 'Stonehenge was built in stages between 3000 and 1500 BC, predating the pyramids of Giza. Its larger sarsen stones weigh up to 25 tonnes and were transported from Marlborough Downs, 25 km away. Archaeological evidence shows it was used as a burial site for centuries, with cremated remains found throughout. Its precise astronomical alignment suggests it served as a calendar for the seasons.',
  },

  {
    id: 'alhambra',
    object: 'key', location: 'Alhambra', lat: 37.1767, lng: -3.5888,
    region: 'Europe', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A palace of carved stucco and murmuring fountains at the foot of a snowy range.',
      'Its name means "the Red One" in Arabic — named for the colour of its walls at dusk.',
      'It was the last stronghold of the Moors in Europe, surrendered in 1492.',
    ],
    discovery: 'The Alhambra palace complex was built by Nasrid sultans in Granada between the 13th and 14th centuries. Its intricate geometric decoration, pools and gardens embody the Islamic paradise garden concept. When the Catholic monarchs Ferdinand and Isabella reconquered Granada in 1492, they were so enchanted by the palace that they chose to preserve it rather than demolish it.',
  },

  {
    id: 'meteora',
    object: 'relic', location: 'Meteora Monasteries', lat: 39.7217, lng: 21.6306,
    region: 'Europe', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Monasteries perched atop sheer rock pillars, as if suspended between earth and sky.',
      'For centuries, the only way in was by rope and wicker basket.',
      'Six still function today in central Greece.',
    ],
    discovery: 'The monasteries of Meteora, built between the 14th and 16th centuries, were constructed on near-inaccessible sandstone pillars to protect monks from Ottoman raids. At its peak there were 24 monasteries; today six remain active. The monks originally accessed them exclusively by ropes and nets hauled by hand — stairs were only carved into the rock in the 1920s.',
  },

  // ── NORTH AMERICA ───────────────────────────────────────────────────────

  {
    id: 'chichen-itza',
    object: 'relic', location: 'Chichén Itzá', lat: 20.6843, lng: -88.5678,
    region: 'North America', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A stepped pyramid aligned with the sun so precisely that twice a year a serpent of light descends its staircase.',
      'Built by a civilisation that had a more accurate calendar than medieval Europe.',
      'Located in the Yucatán Peninsula of Mexico.',
    ],
    discovery: 'During the spring and autumn equinoxes, the angle of sunlight on El Castillo pyramid creates the illusion of a feathered serpent slithering down the north staircase — a phenomenon that draws tens of thousands of visitors. The Maya city of Chichén Itzá was one of the largest in the ancient world, thriving between 600 and 1200 AD. The great ballcourt, the largest in Mesoamerica, hosted a game where the losing (or possibly winning) captain was sacrificed.',
  },

  {
    id: 'grand-canyon',
    object: 'compass', location: 'Grand Canyon', lat: 36.1069, lng: -112.1129,
    region: 'North America', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A mile-deep gash in the earth carved by a single river over six million years.',
      'Its walls are a library of geological time — the oldest exposed rocks are nearly two billion years old.',
      'Located in Arizona, USA, it stretches for 446 km.',
    ],
    discovery: 'The Grand Canyon was carved by the Colorado River through layers of limestone, sandstone and shale, exposing rock formations spanning nearly two billion years of Earth\'s history. Indigenous peoples including the Havasupai have lived within the canyon for at least 800 years. When President Theodore Roosevelt visited in 1903, he declared: "Leave it as it is. You cannot improve on it. The ages have been at work on it, and man can only mar it."',
  },

  {
    id: 'cahokia-mounds',
    object: 'artifact', location: 'Cahokia Mounds', lat: 38.6556, lng: -90.0625,
    region: 'North America', difficulty: 4, author: 'MapMyst', foundBy: [],
    clues: [
      'The ruins of a city that was once larger than London, yet almost no one knows its name.',
      'Built without the wheel or metal tools, its largest earthwork is taller than the Pyramid of the Moon.',
      'Located in Illinois, USA — the most sophisticated pre-Columbian settlement north of Mexico.',
    ],
    discovery: 'Cahokia was a pre-Columbian city that reached its peak around 1100 AD, with an estimated population of 10,000–20,000 people — larger than contemporary London. Built by the Mississippian culture, it contained over 120 earthen mounds, the largest being Monks Mound, which covers more ground than the Great Pyramid of Giza. The city was mysteriously abandoned by 1400 AD, its decline possibly linked to climate change and environmental degradation.',
  },

  {
    id: 'tikal',
    object: 'relic', location: 'Tikal National Park', lat: 17.2220, lng: -89.6237,
    region: 'North America', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Temple spires rise above the rainforest canopy, invisible until you are almost upon them.',
      'This Maya city once ruled much of Central America — and appears in a famous science fiction film.',
      'Located deep in the Guatemalan jungle.',
    ],
    discovery: 'Tikal was one of the most powerful kingdoms of the ancient Maya world, dominating from 200 to 900 AD. At its height it held a population of over 100,000. Its Temple IV, at 65 metres, is the tallest pre-Columbian structure in the Americas. The site gained international fame when it was used as the rebel base "Yavin 4" in Star Wars: A New Hope (1977).',
  },

  {
    id: 'palenque',
    object: 'scroll', location: 'Palenque', lat: 17.4838, lng: -92.0465,
    region: 'North America', difficulty: 3, author: 'MapMyst', foundBy: [],
    clues: [
      'A Maya city emerging from the Mexican jungle, its temples draped in mist.',
      'Its ruler K\'inich Janaab\' Pakal reigned for 68 years — and his tomb hid a secret for a millennium.',
      'The sarcophagus lid was once mistaken for a man piloting a spacecraft.',
    ],
    discovery: 'Palenque flourished between 600 and 800 AD under the ruler Pakal the Great, who ascended the throne at age 12 and ruled for 68 years. When archaeologists opened his tomb inside the Temple of the Inscriptions in 1952, they found his jade-masked sarcophagus — the first royal Maya burial discovered inside a pyramid. The elaborate carvings on the lid sparked wild theories, but scholars agree they depict Pakal descending into the underworld at death.',
  },

  // ── SOUTH AMERICA ───────────────────────────────────────────────────────

  {
    id: 'machu-picchu',
    object: 'artifact', location: 'Machu Picchu', lat: -13.1631, lng: -72.5450,
    region: 'South America', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A city in the clouds, hidden for four centuries in the folds of the Andes.',
      'No mortar holds its stones together — yet they have survived centuries of earthquakes.',
      'An American explorer stumbled upon it in 1911, guided by a local boy.',
    ],
    discovery: 'Built around 1450 by Inca emperor Pachacuti, Machu Picchu sits at 2,430 metres above sea level, invisible from the valley below. Its stones were cut with such precision that a knife blade cannot fit between them. The site was abandoned — likely due to a smallpox epidemic — before Spanish conquistadors could find it. Hiram Bingham III "rediscovered" it in 1911, though local farmers had never stopped living nearby.',
  },

  {
    id: 'nazca-lines',
    object: 'scroll', location: 'Nazca Lines', lat: -14.7390, lng: -75.1300,
    region: 'South America', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Enormous drawings etched into a desert plateau, fully visible only from the air.',
      'A hummingbird, a spider and a monkey are among hundreds of figures stretching up to 370 metres.',
      'Created by the Nazca people between 500 BC and 500 AD in southern Peru.',
    ],
    discovery: 'The Nazca Lines were created by removing the reddish pebbles of the desert floor to reveal the pale ground beneath. The dry, windless plateau has preserved them for over 2,000 years. Maria Reiche, a German mathematician, spent decades mapping them and believed they formed a giant astronomical calendar. Modern studies suggest they may have been ritual walkways connected to water and fertility worship.',
  },

  {
    id: 'christ-redeemer',
    object: 'compass', location: 'Christ the Redeemer', lat: -22.9519, lng: -43.2105,
    region: 'South America', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A giant opens his arms wide over a city of mountains and sea.',
      'He stands atop a peak that locals once called Corcovado — the Hunchback.',
      'Built by a Brazilian and sculpted by a Romanian, he became the symbol of an entire nation.',
    ],
    discovery: 'Christ the Redeemer stands 30 metres tall atop Corcovado Mountain at 710 metres above Rio de Janeiro. Designed by Brazilian engineer Heitor da Silva Costa and sculpted by Polish-French artist Paul Landowski, it was completed in 1931. The statue is struck by lightning approximately three to four times a year during Rio\'s tropical storms — its outer soapstone tiles are regularly replaced as a result.',
  },

  {
    id: 'salar-de-uyuni',
    object: 'gem', location: 'Salar de Uyuni', lat: -20.1338, lng: -67.4891,
    region: 'South America', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'The world\'s largest mirror: a vast white plain that reflects the sky when flooded.',
      'Beneath the salt crust lies more than half the world\'s lithium reserves.',
      'Stranded train carcasses rust at its edge in the Bolivian altiplano.',
    ],
    discovery: 'Salar de Uyuni covers 10,582 km² at an altitude of 3,656 metres in southwest Bolivia. It was formed from prehistoric lakes that dried up over millennia, leaving behind a 10-metre-thick crust of salt. During the rainy season, a thin layer of water creates a perfect mirror effect that NASA uses to calibrate the altimeters of satellites. Bolivia holds an estimated 21 million tonnes of lithium beneath the surface — critical for electric vehicle batteries.',
  },

  {
    id: 'ciudad-perdida',
    object: 'relic', location: 'Ciudad Perdida', lat: 11.0389, lng: -73.9258,
    region: 'South America', difficulty: 4, author: 'MapMyst', foundBy: [],
    clues: [
      'A lost city in the Colombian jungle, older than Machu Picchu by six centuries.',
      'Looters found it first in 1972 — they called it El Infierno Verde, the Green Hell.',
      'You can only reach it after a four-day trek through the Sierra Nevada de Santa Marta.',
    ],
    discovery: 'Ciudad Perdida — "the Lost City" — was built by the Tairona people around 800 AD, making it roughly 650 years older than Machu Picchu. It consists of 169 terraces carved into a steep mountain, connected by a network of stone paths and steps. The Tairona abandoned it following the Spanish conquest; it was rediscovered by treasure hunters in 1972, who began selling its artefacts on the black market before archaeologists could intervene.',
  },

  // ── ASIA ────────────────────────────────────────────────────────────────

  {
    id: 'great-wall-mutianyu',
    object: 'shield', location: 'Great Wall at Mutianyu', lat: 40.4324, lng: 116.5636,
    region: 'Asia', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'The longest wall ever built by human hands — it winds across mountains like a stone dragon.',
      'Contrary to legend, it cannot be seen from space with the naked eye.',
      'It was built to keep nomadic peoples out of the Chinese empire.',
    ],
    discovery: 'The Great Wall of China stretches over 21,000 km when all its sections are measured together. Construction began in the 7th century BC and continued under various dynasties, most famously the Ming (1368–1644). Rather than a single continuous structure, it is a series of walls, watchtowers and earthen ramparts. It is estimated that hundreds of thousands of workers died during construction — many were buried within the wall itself.',
  },

  {
    id: 'petra',
    object: 'relic', location: 'Petra', lat: 30.3285, lng: 35.4444,
    region: 'Asia', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'A city carved directly into rose-red sandstone cliffs, hidden behind a narrow canyon.',
      'You approach it through a crack in the rock called the Siq — then a facade 40 metres tall appears.',
      'Once the capital of the Nabataean kingdom, it controlled the spice trade of the ancient world.',
    ],
    discovery: 'Petra was the capital of the Nabataean Kingdom from around the 4th century BC and was famous for controlling lucrative trade routes between Arabia, Egypt and the Mediterranean. The city\'s rock-cut architecture includes tombs, temples and an 8,500-seat amphitheatre. It was largely unknown to the Western world until Swiss explorer Johann Ludwig Burckhardt visited it in disguise in 1812. Only 15% of the city has been excavated — the vast majority remains underground.',
  },

  {
    id: 'angkor-wat',
    object: 'crown', location: 'Angkor Wat', lat: 13.4125, lng: 103.8670,
    region: 'Asia', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'The largest religious monument in the world, hidden by jungle for centuries.',
      'Built to represent Mount Meru, the home of the gods, with a moat symbolising the cosmic ocean.',
      'It appears on the flag of the country where it stands.',
    ],
    discovery: 'Angkor Wat was built by King Suryavarman II in the early 12th century as a Hindu temple and later converted to Buddhism. Covering 162 hectares, it was the centre of the Khmer Empire, which at its peak was the most extensive empire in Southeast Asian history. The city of Angkor itself may have housed up to one million people — making it the largest pre-industrial city on Earth. It was never truly "lost" — local people always knew of it.',
  },

  {
    id: 'cappadocia-goreme',
    object: 'lantern', location: 'Göreme, Cappadocia', lat: 38.6431, lng: 34.8289,
    region: 'Asia', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'A landscape of fairy chimneys and underground cities carved from volcanic ash.',
      'Early Christians hid entire towns underground here to escape Roman persecution.',
      'Today it is best known for its sunrise hot-air balloon flights over central Turkey.',
    ],
    discovery: 'Cappadocia\'s unique landscape was formed by volcanic eruptions 10 million years ago, which covered the region in thick ash that solidified into soft rock called tuff. Early inhabitants carved homes, churches and eventually entire underground cities — like Derinkuyu, which could shelter 20,000 people — to hide from Arab raids. By the 4th century AD there were over 200 Christian churches carved into the rock, many decorated with Byzantine frescoes still vivid today.',
  },

  {
    id: 'varanasi-ghats',
    object: 'scroll', location: 'Varanasi Ghats', lat: 25.3176, lng: 83.0062,
    region: 'Asia', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Steps descend to a sacred river where pilgrims bathe before dawn and the dead are cremated in public.',
      'One of the oldest continuously inhabited cities on Earth — older than Rome.',
      'Hindus believe dying here grants immediate liberation from the cycle of rebirth.',
    ],
    discovery: 'Varanasi, also known as Benares, has been continuously inhabited for at least 3,000 years and is one of the holiest cities in Hinduism. The city\'s 88 ghats — stone stairways leading to the Ganges — are the site of constant ritual bathing, prayer, and cremation. At the Manikarnika Ghat, funeral pyres burn 24 hours a day, every day. Mark Twain, who visited in 1896, wrote: "Benares is older than history, older than tradition, older even than legend."',
  },

  // ── AFRICA ───────────────────────────────────────────────────────────────

  {
    id: 'great-pyramid',
    object: 'crown', location: 'Great Pyramid of Giza', lat: 29.9792, lng: 31.1342,
    region: 'Africa', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'The only surviving Wonder of the Ancient World, standing for four and a half millennia.',
      'For 3,800 years it was the tallest structure on Earth — no building surpassed it until the 19th century.',
      'It was built not by slaves, but by paid workers who received bread, beer and medical care.',
    ],
    discovery: 'The Great Pyramid of Giza was built around 2560 BC as a tomb for Pharaoh Khufu. It contains an estimated 2.3 million stone blocks weighing an average of 2.5 tonnes each. Modern archaeology has revealed a village of workers near the site, with evidence of organised labour, paid wages, and even a hospital for injured builders — disproving the ancient myth of slave construction. Its interior still holds undiscovered chambers detected by cosmic-ray imaging in 2017.',
  },

  {
    id: 'lalibela',
    object: 'relic', location: 'Lalibela Rock-Hewn Churches', lat: 12.0317, lng: 39.0446,
    region: 'Africa', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Eleven churches carved downward into solid volcanic rock — not built up, but dug down.',
      'A king built them in the 12th century to create a "New Jerusalem" in Africa.',
      'Priests dressed in white robes still hold mass here at dawn, in a living tradition unchanged for 900 years.',
    ],
    discovery: 'The rock-hewn churches of Lalibela were built under King Lalibela of the Zagwe dynasty in the late 12th and early 13th centuries as a holy city for Ethiopian Christians who could not make the pilgrimage to Jerusalem. Carved entirely from single blocks of volcanic basalt, the largest church — Bete Medhane Alem — is considered the world\'s largest monolithic church. Ethiopian oral tradition holds that angels worked alongside humans to complete the construction.',
  },

  {
    id: 'great-zimbabwe',
    object: 'relic', location: 'Great Zimbabwe', lat: -20.2667, lng: 30.9333,
    region: 'Africa', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'A city of massive stone enclosures built without mortar, in sub-Saharan Africa.',
      'European colonisers refused to believe Africans built it — they invented myths of Solomon and Sheba.',
      'It gives its name to an entire nation.',
    ],
    discovery: 'Great Zimbabwe was the capital of a powerful Shona kingdom between the 11th and 15th centuries, at its peak housing up to 18,000 people. Its dry-stone walls — built without mortar — reach heights of 11 metres and are 5 metres thick. When European explorers arrived in the 19th century, they falsely attributed the ruins to Phoenicians or ancient Israelites, unable to accept that an African civilisation had built them. The site became a symbol of African heritage and gave Zimbabwe its name when the country gained independence in 1980.',
  },

  {
    id: 'meroe-pyramids',
    object: 'crown', location: 'Meroë Pyramids', lat: 16.9333, lng: 33.7500,
    region: 'Africa', difficulty: 3, author: 'MapMyst', foundBy: [],
    clues: [
      'Over 200 pyramids stand in the Sudanese desert — more pyramids than Egypt, yet almost unknown.',
      'They are steeper and narrower than Egyptian ones, built for the rulers of the Kushite kingdom.',
      'A 19th-century treasure hunter blew the tops off several of them searching for gold.',
    ],
    discovery: 'The pyramids of Meroë were built by the rulers of the Kushite Kingdom of Meroë between 300 BC and 350 AD. Sudan has more ancient pyramids than Egypt — approximately 200 to 255 compared to Egypt\'s 138. In 1834, Italian explorer Giuseppe Ferlini dynamited the tops off dozens of them searching for treasure, finding gold jewellery in one tomb and destroying the rest. The site remains one of Africa\'s most spectacular and least visited archaeological treasures.',
  },

  {
    id: 'djenne-mosque',
    object: 'scroll', location: 'Great Mosque of Djenné', lat: 13.9025, lng: -4.5550,
    region: 'Africa', difficulty: 3, author: 'MapMyst', foundBy: [],
    clues: [
      'The world\'s largest mud-brick building — and it must be replastered by hand every year.',
      'The entire town helps in the annual re-coating as a festive community ritual.',
      'Built in the heart of Mali, beside a river that floods its foundations each rainy season.',
    ],
    discovery: 'The Great Mosque of Djenné was first built in the 13th century and reconstructed in its current form in 1907. At 75 metres wide and 20 metres tall, it is the world\'s largest mud-brick structure. Every year before the rainy season, the entire community of Djenné participates in the Crépissage — a festival of collective replastering where residents coat the exterior with fresh mud. The mosque\'s wooden beams, called torons, serve as permanent scaffolding for this annual ritual.',
  },

  // ── OCEANIA ─────────────────────────────────────────────────────────────

  {
    id: 'uluru',
    object: 'relic', location: 'Uluru', lat: -25.3444, lng: 131.0369,
    region: 'Oceania', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'A sacred monolith rising from a flat red desert at the centre of a continent.',
      'What you see above ground is less than a tenth of its true size.',
      'The Anangu people have lived around it for at least 30,000 years and ask you not to climb it.',
    ],
    discovery: 'Uluru is a massive sandstone monolith 348 metres high and 9.4 km in circumference, but the rock extends approximately 2.5 km underground. Formed around 550 million years ago, it is sacred to the Anangu people, who call it "Tjukurpa" — the foundation of their law, religion and culture. Climbing was officially closed by the Australian government in 2019 at the request of the Anangu traditional owners. The rock appears to change colour dramatically at sunrise and sunset, glowing deep red and purple.',
  },

  {
    id: 'sydney-opera-house',
    object: 'scroll', location: 'Sydney Opera House', lat: -33.8568, lng: 151.2153,
    region: 'Oceania', difficulty: 1, author: 'MapMyst', foundBy: [],
    clues: [
      'A building that looks like sails — or shells — rising from a harbour.',
      'Its architect won the design competition with an entry that nearly went into the reject pile.',
      'It cost 14 times its budget and took 16 years to build — and its designer never saw it completed.',
    ],
    discovery: 'The Sydney Opera House was designed by Danish architect Jørn Utzon, who won the international competition in 1957. Its signature sail-shaped shells were an unprecedented engineering challenge — Utzon discovered the solution in the geometry of a sphere, which allowed prefabrication of the concrete ribs. Controversially dismissed from the project in 1966 due to political disputes, Utzon never returned to Australia and never saw the building completed. He was awarded the Pritzker Prize in 2003.',
  },

  {
    id: 'milford-sound',
    object: 'gem', location: 'Milford Sound / Piopiotahi', lat: -44.6411, lng: 167.8963,
    region: 'Oceania', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Sheer black cliffs plunge into a narrow channel of dark water in a corner of New Zealand.',
      'Rudyard Kipling called it the eighth wonder of the world.',
      'It rains here 200 days a year — and that only makes it more spectacular.',
    ],
    discovery: 'Milford Sound (known in Māori as Piopiotahi — "a single piopio bird") is a fjord carved by glaciers in Fiordland National Park. Despite its name, it is technically a fjord, not a sound. Its sheer walls reach 1,200 metres above the water. Heavy rainfall creates hundreds of temporary waterfalls that cascade off the cliffs, while a permanent layer of fresh water floats on top of the saltwater below, filtering light and allowing deep-sea coral to grow within just a few metres of the surface.',
  },

  {
    id: 'mount-yasur',
    object: 'lantern', location: 'Mount Yasur, Vanuatu', lat: -19.5253, lng: 169.4425,
    region: 'Oceania', difficulty: 3, author: 'MapMyst', foundBy: [],
    clues: [
      'One of the world\'s most accessible active volcanoes — you can walk to its rim and watch lava bombs explode.',
      'It has been erupting almost continuously for at least 800 years.',
      'Located on an island in the Pacific archipelago of Vanuatu.',
    ],
    discovery: 'Mount Yasur on Tanna Island has been erupting near-continuously since at least 1774, when Captain James Cook observed its glow from out at sea. It is considered one of the most accessible active volcanoes on Earth, with a path leading to its rim where visitors can watch Strombolian eruptions. The local Tannese people consider the volcano sacred — it is central to the Jon Frum cargo cult, a religious movement that emerged in the 1930s and still has active followers.',
  },

  {
    id: 'waitomo-glowworms',
    object: 'lantern', location: 'Waitomo Glowworm Caves', lat: -38.2628, lng: 175.1087,
    region: 'Oceania', difficulty: 2, author: 'MapMyst', foundBy: [],
    clues: [
      'Inside a cave in New Zealand, thousands of tiny blue lights glow on the ceiling — like a night sky underground.',
      'The lights are not stars, but the bioluminescent silk threads of a tiny larva found nowhere else on Earth.',
      'Visitors glide beneath them in silent darkness by boat.',
    ],
    discovery: 'The Waitomo Caves are home to the glowworm Arachnocampa luminosa, a species of fungus gnat found only in New Zealand. The larvae spin sticky silk threads that hang from the cave ceiling, then emit blue-green bioluminescent light to attract insects. The light is produced through a chemical reaction involving luciferin and luciferase — similar to fireflies. The caves were first explored by local Māori chief Tane Tinorau and English surveyor Fred Mace in 1887.',
  },

]
