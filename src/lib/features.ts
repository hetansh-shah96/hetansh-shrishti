import type { IconName } from '../components/Icon'

// The single list of everything in the app: one name, one icon, one place per feature.
// More shows it grouped; Home picks a few "next steps" from it.
export type Group = 'plan' | 'play' | 'day'
export type Feature = { to: string; icon: IconName; title: string; short?: string; blurb: string; group: Group }

export const GROUPS: Record<Group, string> = {
  plan: 'Plan your visit',
  play: 'Games & keepsakes',
  day: 'On the wedding days',
}

export const FEATURES: Feature[] = [
  { to: '/schedule', icon: 'calendar', title: 'Schedule & venues', short: 'Schedule', blurb: 'Both days, timings, dress codes, maps', group: 'plan' },
  { to: '/rsvp', icon: 'envelope', title: 'RSVP', blurb: 'Tell us who’s coming, and your food preference', group: 'plan' },
  { to: '/travel', icon: 'car', title: 'Travel desk', blurb: 'Arrivals, pickups, cab buddies, where to stay', group: 'plan' },
  { to: '/family', icon: 'tree', title: 'Family tree', blurb: 'Who’s who across both Shah families', group: 'plan' },
  { to: '/chat', icon: 'chat', title: 'Chat & updates', short: 'Chat', blurb: 'Group chat and announcements from us', group: 'plan' },
  { to: '/songs', icon: 'music', title: 'DJ Night songs', short: 'DJ songs', blurb: 'Ask for a song, vote for your favourites', group: 'play' },
  { to: '/quiz', icon: 'target', title: 'Couple quiz', blurb: 'How well do you know us? Scores for your team', group: 'play' },
  { to: '/pureblood', icon: 'flask', title: 'Pilvai Pureblood test', short: 'Pureblood test', blurb: 'Your blood status and snack house', group: 'play' },
  { to: '/capsule', icon: 'letter', title: 'Time capsule', blurb: 'A letter we open on our first anniversary', group: 'play' },
  { to: '/story', icon: 'play', title: 'Our story', blurb: 'Replay the save-the-date', group: 'play' },
  { to: '/live', icon: 'live', title: 'Live on the day', short: 'Live', blurb: 'Ritual tracker, reactions, livestream', group: 'day' },
  { to: '/photos', icon: 'camera', title: 'Photo albums', blurb: 'Everyone’s photos from every event', group: 'day' },
  { to: '/hunt', icon: 'search', title: 'Scavenger hunt', blurb: 'Snap the list, score for your side', group: 'day' },
]

export const feature = (to: string) => FEATURES.find(f => f.to === to)!
