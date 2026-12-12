import { COUPLE, DAYS, SITE_URL, VENUES } from '../config'

type Day = (typeof DAYS)[number]
const ymd = (iso: string) => iso.replaceAll('-', '')
const nextDay = (iso: string) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10) }
const title = (d: Day) => `${COUPLE.groom} & ${COUPLE.bride}: ${d.title}${d.tentative ? ' (tentative)' : ''}`
const details = (d: Day) =>
  `${d.teaser}\n\nWhat to wear: ${d.dress} (one outfit for the whole day)\n\nTimings, RSVP and updates: ${SITE_URL}\n\nWith love, the Shahs 💌`
const where = (d: Day) => { const v = VENUES[d.venue]; return v.address.startsWith('Address') ? 'Mumbai' : `${v.name}, ${v.address}` }

/** Google Calendar "add event" link: opens Google Calendar with everything pre-filled; the guest taps Save. */
export function googleCalendarUrl(d: Day) {
  const p = new URLSearchParams({
    action: 'TEMPLATE', text: title(d), dates: `${ymd(d.date)}/${ymd(nextDay(d.date))}`,
    details: details(d), location: where(d), ctz: 'Asia/Kolkata',
  })
  return `https://calendar.google.com/calendar/render?${p}`
}

/** One .ics file with every day + reminders (Apple Calendar, Outlook, Samsung, Google import). */
export function downloadIcs(days: readonly Day[] = DAYS) {
  const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
  const events = days.map(d => [
    'BEGIN:VEVENT', `UID:${d.id}-hetansh-shrishti-2027@wedding`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(d.date)}`, `DTEND;VALUE=DATE:${ymd(nextDay(d.date))}`,
    `SUMMARY:${esc(title(d))}`, `DESCRIPTION:${esc(details(d))}`, `LOCATION:${esc(where(d))}`, `URL:${SITE_URL}`,
    'BEGIN:VALARM', 'TRIGGER:-P7D', 'ACTION:DISPLAY', `DESCRIPTION:${esc(`One week to go: ${title(d)}`)}`, 'END:VALARM',
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${esc(`Tomorrow: ${title(d)}`)}`, 'END:VALARM',
    'END:VEVENT',
  ].join('\r\n'))
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hetansh & Shrishti//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...events, 'END:VCALENDAR'].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  a.download = days.length > 1 ? 'hetansh-shrishti-wedding.ics' : `hetansh-shrishti-${days[0].id}.ics`
  document.body.appendChild(a); a.click(); a.remove()
}
