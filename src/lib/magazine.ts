// The app as a magazine: reading order, page numbers and section names for the flipbook navigation.
export const MAGAZINE: { path: string; title: string; section: string }[] = [
  { path: '/home', title: 'Cover', section: 'Cover' },
  { path: '/fun', title: 'Contents', section: 'Contents' },
  { path: '/schedule', title: 'The plan', section: 'The Plan' },
  { path: '/rsvp', title: 'The reply card', section: 'RSVP' },
  { path: '/travel', title: 'Getting here', section: 'Travel' },
  { path: '/family', title: 'Who’s who', section: 'Family' },
  { path: '/chat', title: 'Letters & updates', section: 'Chat' },
  { path: '/quiz', title: 'How well do you know us?', section: 'Games' },
  { path: '/pureblood', title: 'The Pilvai Pureblood test', section: 'Games' },
  { path: '/bingo', title: 'Wedding bingo', section: 'Games' },
  { path: '/hunt', title: 'The scavenger hunt', section: 'Games' },
  { path: '/photos', title: 'The album', section: 'Photos' },
  { path: '/live', title: 'Live from the mandap', section: 'Live' },
  { path: '/capsule', title: 'A letter for 2028', section: 'Letters' },
]

export const pageIndex = (path: string) => MAGAZINE.findIndex(p => p.path === path || (p.path === '/rsvp' && path.startsWith('/i/')))
export const pageNo = (i: number) => String(i + 1).padStart(2, '0')
