// ─────────────────────────────────────────────────────────────────────
//  ALL WEDDING CONTENT LIVES HERE. Edit this file to update the app.
//  Anything marked TODO / TBC is a placeholder waiting on real details.
// ─────────────────────────────────────────────────────────────────────

export const COUPLE = {
  groom: 'Hetansh',
  bride: 'Shrishti',
  surname: 'Shah',
  hashtag: '', // TODO: pick a hashtag (ideas in WEDDING_APP_PLAN.md). Empty = hidden.
  invocation: 'Shri Krishna Sharanam Mamah', // not displayed (removed at Hetansh's request)
  roots: 'Gujarati Vaishnavs from Pilvai',
}

export const WEDDING_DATE = '2027-05-29T11:00:00+05:30' // TODO: actual muhurat time

export const SUPABASE = {
  url: 'https://srkmziulmhmalfuujens.supabase.co',
  key: 'sb_publishable_7jaolr6l-40HAikiS9jdfA_g-hPLsjc', // publishable key — safe to ship in the browser
}

// ── Phased release ─────────────────────────────────────────────────────
// Each phase unlocks on its date. Add ?preview to the URL to see everything early.
export type PhaseId = 1 | 2 | 3 | 4
// Master switch: true = every feature open to guests right now (phase dates are ignored).
// Set to false to go back to the dated, phased release below.
export const OPEN_ALL = true
export const PHASES: { id: PhaseId; name: string; unlock: string; blurb: string; emoji: string }[] = [
  { id: 1, name: 'Save the Date', unlock: '2026-12-01', emoji: '💌', blurb: 'Our story, dates, venue, RSVP & the Pilvai Pureblood test' },
  { id: 2, name: 'The Invite', unlock: '2027-02-15', emoji: '🪔', blurb: 'Full itinerary, rituals explained, dress codes, travel desk & family tree' },
  { id: 3, name: 'Countdown', unlock: '2027-04-15', emoji: '💃', blurb: 'Chat, games, couple quiz, DJ night song requests & Team Hetansh vs Team Shrishti' },
  { id: 4, name: 'Wedding Week', unlock: '2027-05-22', emoji: '📸', blurb: 'Live photo albums, check-in, live announcements & the projector wall' },
]

export const VENUES = {
  flags: {
    name: "Flag's Banquet, Evershine",
    short: "Flag's Banquet",
    address: '2nd Floor, Evershine Mall, Chincholi Bunder, New Link Road, Malad West, Mumbai 400064',
    phone: '08062463418',
    maps: "https://www.google.com/maps/search/?api=1&query=Flag's+Banquet+Evershine+Mall+Malad+West+Mumbai",
    embed: 'https://maps.google.com/maps?q=Evershine+Mall+Malad+West+Mumbai&z=15&output=embed',
    notes: ['Pillarless, centrally air-conditioned ballroom', 'Pure vegetarian catering', 'Parking: details coming soon'],
  },
  hall: {
    name: 'Hall, Kalpataru Towers',
    short: 'Kalpataru Towers',
    address: 'Hall, Kalpataru Towers, Akurli Road, Mumbai',
    phone: '',
    maps: 'https://www.google.com/maps/search/?api=1&query=Kalpataru+Towers+Akurli+Road+Mumbai',
    embed: 'https://maps.google.com/maps?q=Kalpataru+Towers+Akurli+Road+Mumbai&z=15&output=embed',
    notes: ['Mameru, Mehendi & DJ Night on 28 May are here.'],
  },
} as const
export type VenueId = keyof typeof VENUES

// Day-level view (Phase 1). Event-level detail unlocks in Phase 2.
export const DAYS = [
  { id: 'day0', date: '2027-05-28', label: 'Friday, 28 May 2027', title: 'Mameru, Mehendi & DJ Night', venue: 'hall' as VenueId, tentative: true,
    teaser: 'Hetansh’s Mameru, henna in the afternoon, then a DJ night to dance it all off. Details coming soon.' },
  { id: 'wedding', date: '2027-05-29', label: 'Saturday, 29 May 2027', title: 'The Wedding', venue: 'flags' as VenueId, tentative: false,
    teaser: 'Jaan, Hast Melap, Mangal Fera & a big Gujarati feast.' },
]

// Full itinerary — revealed in Phase 2. TODO: real times.
export const EVENTS = [
  { id: 'mandap', day: 'day0', title: 'Mandap Muhurat & Ganesh Sthapana', time: 'Morning · TBC', venue: 'hall' as VenueId, family: true,
    dress: 'Traditional pastels', swatches: ['#f6d8c8', '#c9e4d6', '#f2e3a5'] },
  { id: 'mameru', day: 'day0', title: 'Mameru (Hetansh’s side)', time: 'TBC', venue: 'hall' as VenueId, family: true,
    dress: 'Traditional', swatches: ['#7a1631', '#c9a227', '#f6d8c8'] },
  { id: 'mehendi', day: 'day0', title: 'Mehendi', time: 'Afternoon · TBC', venue: 'hall' as VenueId,
    dress: 'Greens & yellows', swatches: ['#6a9a5b', '#f2c14e', '#fff3c4'] },
  { id: 'garba', day: 'day0', title: 'DJ Night', time: 'Evening · TBC', venue: 'hall' as VenueId,
    dress: 'Party wear: bling welcome', swatches: ['#d42a6b', '#f2a93b', '#3b0f3a'] },
  { id: 'pithi', day: 'wedding', title: 'Pithi', time: 'Early morning · TBC', venue: 'hall' as VenueId, family: true,
    dress: 'Yellow — clothes you don’t mind ruining', swatches: ['#f2c14e', '#fff3c4'] },
  { id: 'jaan', day: 'wedding', title: 'Jaan (Baraat) & Ponkhvu', time: 'Late morning · TBC', venue: 'flags' as VenueId,
    dress: 'Traditional — reds, pinks & gold', swatches: ['#7a1631', '#d42a6b', '#c9a227'] },
  { id: 'fera', day: 'wedding', title: 'Hast Melap & Mangal Fera', time: 'Muhurat · TBC', venue: 'flags' as VenueId,
    dress: 'Traditional — reds, pinks & gold', swatches: ['#7a1631', '#d42a6b', '#c9a227'] },
  { id: 'lunch', day: 'wedding', title: 'Lunch & Blessings', time: 'Afternoon · TBC', venue: 'flags' as VenueId,
    dress: '—', swatches: [] },
]

// "What's happening?" explainer for friends new to Gujarati weddings — Phase 2. Please review wording.
export const RITUALS = [
  { name: 'Mandap Muhurat', text: 'A puja at the first pillar of the mandap, asking for blessings before the celebrations begin.' },
  { name: 'Ganesh Sthapana', text: 'Lord Ganesh is invited first, to clear every obstacle from the path ahead.' },
  { name: 'Pithi', text: 'The Gujarati haldi — a turmeric & sandalwood paste for that wedding glow (and a lot of mess).' },
  { name: 'Mameru', text: 'On both sides, the mama (maternal uncle) showers his bhanej or bhanji with gifts and blessings: for Shrishti, that includes the panetar saree and chudo.' },
  { name: 'Jaan', text: 'The groom’s procession. Expect dhol, dancing and absolutely no punctuality.' },
  { name: 'Ponkhvu', text: 'The bride’s mother welcomes the groom — and playfully tries to catch his nose. He must stay humble!' },
  { name: 'Hast Melap', text: 'Their hands are joined and tied together — the actual moment of marriage.' },
  { name: 'Mangal Fera', text: 'Four rounds of the sacred fire for Dharma, Artha, Kama & Moksha.' },
  { name: 'Kansar', text: 'They feed each other kansar, a sweet — the first meal as a married couple.' },
  { name: 'Aeki Beki', text: 'A ring is hidden in a bowl of water & milk. Whoever finds it first rules the house. Place your bets.' },
]

export const FAQ = [
  { q: 'Wait — you’re both Shahs?', a: 'Yes! Two Shah families, one wedding — and zero surname-change paperwork.' },
  { q: 'What food will be served?', a: 'Pure vegetarian. Tell us about Jain / no onion-garlic needs in your RSVP.' },
  { q: 'Is 28 May confirmed?', a: 'Not yet — it’s tentative. We’ll post an update here and notify you.' },
  { q: 'When will the full schedule be out?', a: 'Detailed timings, rituals and dress codes unlock in mid-February.' },
  { q: 'Who do I call?', a: 'Coordinator contacts coming soon.' }, // TODO
]

// ── Pilvai Pureblood Test ──────────────────────────────────────────────
export const HOUSES = {
  khaman: { name: 'House Khaman', emoji: '🟨', color: '#f2c14e', trait: 'Soft, spongy and loved by everyone. You’re the family’s peacemaker.' },
  thepla: { name: 'House Thepla', emoji: '🥙', color: '#6a9a5b', trait: 'Travels well, never spoils. You’re the reliable one who packs snacks for everyone.' },
  fafda: { name: 'House Fafda', emoji: '🥨', color: '#f2a93b', trait: 'Crunchy outside, best with jalebi. Sunday-morning royalty with strong opinions.' },
  khandvi: { name: 'House Khandvi', emoji: '🌀', color: '#d42a6b', trait: 'Elegant, complicated, rolled to perfection. You’re the dramatic one.' },
} as const
export type House = keyof typeof HOUSES

export const BLOOD = {
  pureblood: { title: 'Certified Pilvai Pureblood', blurb: 'Pilvai runs in your veins. The elders will ask you to recite the family tree at the mandap.' },
  half: { title: 'Half-Pilvai', blurb: 'Pilvai on one side, the rest of the world on the other. Dual citizenship granted.' },
  honorary: { title: 'Honorary Pilvai', blurb: 'Not born into it, but you’ve eaten enough thepla to qualify.' },
  bahaarwala: { title: 'Lovable Bahaar-wala', blurb: 'An outsider — but a cherished one. Purebloods will adopt you by the second garba round.' },
} as const
export type Blood = keyof typeof BLOOD

// Heritage questions decide your blood status; personality questions pick your house.
export const PUREBLOOD_QUIZ: { q: string; kind: 'blood' | 'house'; options: { label: string; value: number | House }[] }[] = [
  { q: 'Where is your family’s native place?', kind: 'blood', options: [
    { label: 'Pilvai, obviously', value: 3 }, { label: 'Elsewhere in Gujarat', value: 2 }, { label: 'Mumbai since forever', value: 1 }, { label: 'Not Gujarati at all', value: 0 } ] },
  { q: 'A relative greets you with “Jai Shri Krishna”. You…', kind: 'blood', options: [
    { label: 'Reply “Jai Shri Krishna” before they finish', value: 3 }, { label: 'Fold hands & smile', value: 2 }, { label: 'Say “Hi uncle!”', value: 1 }, { label: 'Look around for Krishna', value: 0 } ] },
  { q: 'How many Pilvai relatives can you name without help?', kind: 'blood', options: [
    { label: '20+ (with nicknames)', value: 3 }, { label: '5–20', value: 2 }, { label: 'Just the ones at this wedding', value: 1 }, { label: 'Hetansh & Shrishti count?', value: 0 } ] },
  { q: 'Pick your Sunday breakfast', kind: 'house', options: [
    { label: 'Khaman with green chutney', value: 'khaman' }, { label: 'Thepla & chai', value: 'thepla' },
    { label: 'Fafda-jalebi, no debate', value: 'fafda' }, { label: 'Khandvi, rolled perfectly', value: 'khandvi' } ] },
  { q: 'At a wedding you are usually…', kind: 'house', options: [
    { label: 'Making sure everyone has eaten', value: 'khaman' }, { label: 'Holding everyone’s bags & chargers', value: 'thepla' },
    { label: 'Reviewing the food like a critic', value: 'fafda' }, { label: 'Owning the dance floor', value: 'khandvi' } ] },
  { q: 'The DJ plays “Dholida”. You…', kind: 'house', options: [
    { label: 'Pull the shy cousins in', value: 'khaman' }, { label: 'Garba, steady & tireless till 2 am', value: 'thepla' },
    { label: 'Critique everyone’s steps', value: 'fafda' }, { label: 'Already in the centre circle', value: 'khandvi' } ] },
]

// ── Our story (the animated save-the-date) ─────────────────────────────
// `scene` picks the illustration, `ms` how long it stays before auto-advancing.
export const STORY: { scene: 'shrishti' | 'hetansh' | 'houses' | 'montage' | 'date'; caption: string; ms?: number }[] = [
  { scene: 'shrishti', ms: 6200, caption: 'Meet Shrishti: K-drama marathoner, Shinchan’s biggest fan, and best friend to every dog on the street.' },
  { scene: 'hetansh', ms: 6000, caption: 'Meet Hetansh: chess player, F1 fanatic, Federer loyalist, and always up for the next adventure.' },
  { scene: 'houses', ms: 6400, caption: 'A Hufflepuff and a Slytherin? The elders checked the records: both Pilvai Purebloods. Approved.' },
  { scene: 'montage', ms: 7200, caption: 'Since then: pizza to Japanese blue rice, beach sunsets, long drives, and every Virat century, together.' },
  { scene: 'date', caption: '' },
]

// ── Host console ───────────────────────────────────────────────────────
export const SITE_URL = 'https://hetansh-shah96.github.io/hetansh-shrishti/'
// WhatsApp invite text. {name} = family name, {link} = their personal link. Edit freely.
export const WHATSAPP_TEMPLATE =
  'Kem cho {name}! 💌\n\nHetansh & Shrishti are getting married on *29 May 2027* in Mumbai, and we would love to have you with us.\n\nYour personal invite (tap to open): {link}\n\nPlease RSVP by 31 March 2027. 🙏'

// ── Phase 2: travel desk ───────────────────────────────────────────────
// Approximate guidance for outstation guests. Please sanity-check before Feb.
export const TRAVEL_TIPS = [
  { icon: '✈️', title: 'Flying in', text: 'Mumbai airport (BOM): T1 domestic, T2 international + most domestic. Malad West is ~45–75 min by cab depending on traffic. Navi Mumbai airport is much farther (allow 2+ hours).' },
  { icon: '🚆', title: 'By train from Gujarat', text: 'Get off at Borivali, the closest big station (~20 min to Malad). Malad local station on the Western line is ~10 min from the venue by auto.' },
  { icon: '🚗', title: 'Driving', text: 'Venue is on New Link Road, Malad West, at Evershine Mall. Parking details coming soon.' },
  { icon: '🌡️', title: 'Late-May Mumbai', text: 'Hot and humid, around 33°C. Light fabrics, sunglasses and a water bottle. Pre-monsoon showers are possible.' },
]

// ── Phase 2: family tree ───────────────────────────────────────────────
// TODO(Hetansh): replace names; add/remove people freely. gen: 0 grandparents · 1 parents' generation · 2 our generation.
// `pair` puts two people side by side as a couple. `photo` = file in src/assets (optional).
export type Person = { id: string; name: string; term: string; meaning: string; gen: 0 | 1 | 2; pair?: string; note?: string; me?: boolean }
export const FAMILY_TREE: Record<'groom' | 'bride', { label: string; people: Person[] }> = {
  groom: { label: 'Hetansh’s family', people: [
    { id: 'g-dada', name: 'Dada', term: 'Dada', meaning: 'father’s father', gen: 0, pair: 'g-dadi' },
    { id: 'g-dadi', name: 'Dadi', term: 'Dadi', meaning: 'father’s mother', gen: 0 },
    { id: 'g-nana', name: 'Nana', term: 'Nana', meaning: 'mother’s father', gen: 0, pair: 'g-nani' },
    { id: 'g-nani', name: 'Nani', term: 'Nani', meaning: 'mother’s mother', gen: 0 },
    { id: 'g-papa', name: 'Papa', term: 'Pappa', meaning: 'father', gen: 1, pair: 'g-mummy' },
    { id: 'g-mummy', name: 'Mummy', term: 'Mummy', meaning: 'mother', gen: 1 },
    { id: 'g-kaka', name: 'Kaka', term: 'Kaka', meaning: 'father’s brother', gen: 1, pair: 'g-kaki' },
    { id: 'g-kaki', name: 'Kaki', term: 'Kaki', meaning: 'kaka’s wife', gen: 1 },
    { id: 'g-mama', name: 'Mama', term: 'Mama', meaning: 'mother’s brother', gen: 1, pair: 'g-mami' },
    { id: 'g-mami', name: 'Mami', term: 'Mami', meaning: 'mama’s wife', gen: 1 },
    { id: 'g-me', name: 'Hetansh', term: 'Var-raja', meaning: 'the groom', gen: 2, me: true, note: 'Slytherin, bookworm, Virat fan.' },
    { id: 'g-cousins', name: 'Cousins', term: 'Pitrai / Mosai bhai-ben', meaning: 'cousins', gen: 2 },
  ] },
  bride: { label: 'Shrishti’s family', people: [
    { id: 'b-dada', name: 'Dada', term: 'Dada', meaning: 'father’s father', gen: 0, pair: 'b-dadi' },
    { id: 'b-dadi', name: 'Dadi', term: 'Dadi', meaning: 'father’s mother', gen: 0 },
    { id: 'b-nana', name: 'Nana', term: 'Nana', meaning: 'mother’s father', gen: 0, pair: 'b-nani' },
    { id: 'b-nani', name: 'Nani', term: 'Nani', meaning: 'mother’s mother', gen: 0 },
    { id: 'b-papa', name: 'Papa', term: 'Pappa', meaning: 'father', gen: 1, pair: 'b-mummy' },
    { id: 'b-mummy', name: 'Mummy', term: 'Mummy', meaning: 'mother', gen: 1 },
    { id: 'b-foi', name: 'Foi', term: 'Foi', meaning: 'father’s sister', gen: 1, pair: 'b-fuva' },
    { id: 'b-fuva', name: 'Fuva', term: 'Fuva', meaning: 'foi’s husband', gen: 1 },
    { id: 'b-masi', name: 'Masi', term: 'Masi', meaning: 'mother’s sister', gen: 1, pair: 'b-masa' },
    { id: 'b-masa', name: 'Masa', term: 'Masa', meaning: 'masi’s husband', gen: 1 },
    { id: 'b-sister', name: 'Shruti', term: 'Ben', meaning: 'sister', gen: 2, note: 'Engaged to Parth.' },
    { id: 'b-me', name: 'Shrishti', term: 'Kanya', meaning: 'the bride', gen: 2, me: true, note: 'Hufflepuff, K-drama queen, dog lover.' },
  ] },
}

// ── Phase 3: chat, quiz, teams ─────────────────────────────────────────
export const TEAMS = {
  groom: { name: 'Team Hetansh', emoji: '🐍', color: '#1f6b45' },
  bride: { name: 'Team Shrishti', emoji: '🦡', color: '#d4a20f' },
} as const
export type Team = keyof typeof TEAMS

export const CHANNELS = [
  { id: 'general', name: 'General', emoji: '💬', about: 'Say hi to everyone' },
  { id: 'travel', name: 'Travel', emoji: '🚕', about: 'Cab shares, flights, trains' },
  { id: 'sangeet', name: 'DJ Night', emoji: '🎧', about: 'Song requests & dance plans' }, // id kept for the database
  { id: 'help', name: 'Help', emoji: '🙋', about: 'Questions for the organisers' },
] as const

// "How well do you know us?" TODO(Hetansh & Shrishti): set the real answers (answer = index of the correct option).
export const COUPLE_QUIZ: { q: string; options: string[]; answer: number; reveal?: string }[] = [
  { q: 'What is Shrishti’s all-time favourite dish?', options: ['Pav bhaji', 'Japanese blue rice', 'Dhokla', 'Pasta'], answer: 1 },
  { q: 'Which Harry Potter house is Hetansh?', options: ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'], answer: 3 },
  { q: 'Which Harry Potter house is Shrishti?', options: ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'], answer: 1 },
  { q: 'Whose jersey number do they both love?', options: ['7', '10', '18', '45'], answer: 2, reveal: 'King Kohli, always.' },
  { q: 'Which race will Hetansh never miss?', options: ['MotoGP', 'Formula 1', 'Marathons', 'IPL auctions'], answer: 1 },
  { q: 'Hetansh’s tennis GOAT, forever?', options: ['Nadal', 'Djokovic', 'Federer', 'Alcaraz'], answer: 2, reveal: 'RF, always.' },
  { q: 'How many times has Hetansh gone scuba diving?', options: ['Never', 'Once', 'Twice', 'Ten times'], answer: 2 },
  { q: 'Which cuisine does Hetansh love most?', options: ['Lebanese', 'Italian', 'Chinese', 'Mexican'], answer: 0 },
  { q: 'Hetansh’s go-to comfort food?', options: ['Sandwich', 'Maggi', 'Khichdi', 'Pav bhaji'], answer: 0 },
  { q: 'Which board game would Hetansh challenge you to?', options: ['Ludo', 'Carrom', 'Chess', 'Monopoly'], answer: 2 },
  { q: 'Which cartoon is Shrishti’s favourite?', options: ['Doraemon', 'Shinchan', 'Tom & Jerry', 'Pokémon'], answer: 1 },
  { q: 'Where would you most likely find them on a weekend?', options: ['A new restaurant', 'The beach', 'Watching cricket', 'All of the above'], answer: 3 },
  { q: 'Where are both families originally from?', options: ['Pilvai', 'Surat', 'Rajkot', 'Kutch'], answer: 0, reveal: 'Certified Pilvai Purebloods.' },
  { q: 'Who is more likely to be reading a book right now?', options: ['Hetansh', 'Shrishti'], answer: 0 },
  { q: 'Who is more likely to be watching a K-drama right now?', options: ['Hetansh', 'Shrishti'], answer: 1 },
]

// ── Phase 4: photos, hunt, wall ────────────────────────────────────────
export const ALBUMS = ['Mehendi', 'DJ Night', 'Pithi', 'Wedding', 'Candid', 'Scavenger Hunt'] as const
export const HUNT_TASKS = [
  { id: 'selfie-couple', task: 'A selfie with the bride or groom', pts: 30, emoji: '🤳' },
  { id: 'dance', task: 'Someone mid-dance-move', pts: 20, emoji: '💃' },
  { id: 'mehendi', task: 'The best mehendi design you can find', pts: 15, emoji: '🌿' },
  { id: 'eldest', task: 'You with the eldest guest you can find', pts: 20, emoji: '👵' },
  { id: 'emotional', task: 'Someone getting emotional', pts: 25, emoji: '😭' },
  { id: 'nose', task: 'Ponkhvu: the moment someone tries to catch the groom’s nose', pts: 40, emoji: '👃' },
  { id: 'food', task: 'Your favourite dish of the day', pts: 10, emoji: '🍛' },
  { id: 'new-friend', task: 'You with someone from the other team you just met', pts: 25, emoji: '🤝' },
  { id: 'first-time', task: 'Someone trying something for the very first time', pts: 15, emoji: '🧭' },
  { id: 'jersey18', task: 'Anyone wearing #18 or cricket gear', pts: 30, emoji: '🏏' },
]
export const REACTIONS = ['❤️', '😍', '🎉', '👏', '😂', '😭', '🔥', '💃', '🙏'] as const
export const LIVESTREAM_URL = '' // TODO: YouTube/Zoom link for relatives abroad
// Suggested live-status presets for the host console (ritual tracker)
export const STATUS_PRESETS = [
  ['Jaan has left 🥁', 'The baraat is on its way to Flag’s'], ['Ponkhvu 👃', 'Groom being welcomed at the entrance'],
  ['Hast Melap 🤝', 'Hands joined, the moment of marriage'], ['Mangal Fera 1 of 4 🔥', 'Dharma'], ['Mangal Fera 2 of 4 🔥', 'Artha'],
  ['Mangal Fera 3 of 4 🔥', 'Kama'], ['Mangal Fera 4 of 4 🔥', 'Moksha'], ['Lunch is served 🍛', 'Head to the dining hall'],
] as const

// ── Push notifications ─────────────────────────────────────────────────
// Public half of the VAPID key pair (safe to ship). Private half: Supabase app_secrets / Wedding\Private\PUSH_KEYS.txt
export const PUSH_PUBLIC_KEY = 'BIG7q1ANS7u-ZvSZyCWNRQ25zswVA__U62Z0aao7R-Tf4qLPM-o6WLCncXvZp1TpWArim6sDUuIl71YmGeeSoxc'

// WhatsApp reminder for families who haven't replied. {name} and {link} are filled in.
export const WHATSAPP_REMINDER =
  'Hi {name}! 🙏 Just a gentle reminder to RSVP for Hetansh & Shrishti’s wedding on *29 May 2027*. It takes 30 seconds: {link}\n\nThank you! 💌'

// ── Wedding bingo (Phase 4) ── each guest gets a shuffled 4×4 card from this list (needs 15+; one square is FREE)
export const BINGO_MOMENTS = [
  'Dhol starts and an uncle jumps in', 'Someone cries at the pheras', 'Groom’s nose caught at Ponkhvu',
  'A kid falls asleep on chairs', 'Someone asks “beta, when is your turn?”', 'Photographer says “one more!”',
  'Jutta chupai negotiations begin', 'Someone dances to Dholida', 'An aunty fixes someone’s dupatta',
  'Second helping of dessert', 'A selfie with the couple', 'Someone talks F1 or Federer with the groom',
  'Garba circle forms out of nowhere', 'Couple feed each other kansar', 'A WhatsApp forward about the wedding',
  'Someone says “in our time…”', 'The bride laughs mid-ritual', 'Group photo with 20+ people',
  'Someone wears #18', 'Kid steals the spotlight on stage',
]

// ── Where to stay (Phase 2 travel desk) ── researched 28 Nov 2026; confirm before Feb. No prices: they change daily.
// TODO(Hetansh): if you book a room block / family rate somewhere, add it here with a note.
export const STAYS: { name: string; tier: 'Closest' | 'Comfort' | 'Premium'; area: string; note: string }[] = [
  { name: 'Hotel Sai Palace Grand Malad', tier: 'Closest', area: 'New Link Road, Evershine Nagar, Malad West', note: 'Same road as the venue, the most convenient for the wedding day.' },
  { name: 'Lemon Tree Premier Malad', tier: 'Comfort', area: 'Malad West, near Inorbit Mall', note: 'Well reviewed, short drive to Evershine Mall.' },
  { name: 'Hotel Mumbai House Mindspace', tier: 'Comfort', area: 'Mindspace, Malad West', note: 'Budget-friendly and close to Inorbit Mall.' },
  { name: 'Sheetal Residency', tier: 'Comfort', area: 'Malad West, near Inorbit Mall', note: 'Simple and close by.' },
  { name: 'Radisson Mumbai Goregaon', tier: 'Premium', area: 'Goregaon West', note: 'Upscale, about one suburb south of Malad.' },
  { name: 'The Fern, Goregaon', tier: 'Premium', area: 'Goregaon', note: 'Upscale with good reviews; a short drive from the venue.' },
]
