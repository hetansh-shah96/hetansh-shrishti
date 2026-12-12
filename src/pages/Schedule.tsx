import { useState } from 'react'
import { AddToCalendar } from '../components/AddToCalendar'
import { Icon } from '../components/Icon'
import { Btn, Card, H2, H3 } from '../components/ui'
import { DAYS, EVENTS, RITUALS, VENUES, type VenueId } from '../config'
import { isIOS } from '../lib/install'
import { useOnline } from '../lib/online'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'

type Day = (typeof DAYS)[number]
const weekday = (d: Day) => d.label.split(',')[0]
/** 'Evening · muhurat TBC' → 'Evening'. The note under the plan says once that times are still coming. */
const splitTime = (time: string) => { const [when = '', more = ''] = time.split(' · ').filter(p => !p.includes('TBC')); return { when, more } }

/** One day at a time: pick 28 or 29 May and the plan, outfit, venue and rituals below all follow. */
export default function Schedule() {
  const online = useOnline()
  // Opens on the wedding itself, except on 28 May when today's plan matters more.
  const [id, setId] = useState<string>(() => DAYS.find(d => d.date === new Date().toLocaleDateString('en-CA'))?.id ?? 'wedding')
  const day = DAYS.find(d => d.id === id)!
  return (
    <div className="space-y-5 pt-6">
      <H2>Two days of celebration</H2>

      <div role="tablist" aria-label="Choose a day" className="grid grid-cols-2 gap-2.5">
        {DAYS.map(d => (
          <button key={d.id} role="tab" aria-selected={id === d.id} onClick={() => setId(d.id)}
            className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors ${id === d.id ? 'border-action bg-action text-on-action' : 'border-line bg-paper text-ink'}`}>
            <span className={`font-display text-4xl font-bold leading-none ${id === d.id ? 'text-[#f0d080]' : 'text-gold-deep'}`}>{Number(d.date.slice(8))}</span>
            <span className="min-w-0 text-sm leading-tight"><span className="block font-bold">{weekday(d)}</span>
              <span className={`mt-0.5 block text-xs font-medium ${id === d.id ? 'text-white/85' : 'text-muted'}`}>{d.tentative ? 'May, tentative' : 'May 2027'}</span></span>
          </button>
        ))}
      </div>

      <DayPlan key={`plan-${id}`} day={day} />
      <Venue key={`venue-${id}`} id={day.venue} online={online} />
      <Rituals key={`rituals-${id}`} dayId={id} />
    </div>
  )
}

function DayPlan({ day }: { day: Day }) {
  const events = EVENTS.filter(e => e.day === day.id)
  const waiting = events.some(e => e.time.includes('TBC'))
  return (
    <Card>
      <h3 className="font-display text-2xl font-bold leading-tight">{day.title}</h3>
      {isUnlocked(2) ? <>
        <ol className="mt-3 divide-y divide-line">
          {events.map(e => {
            const { when, more } = splitTime(e.time)
            const note = [more && more[0].toUpperCase() + more.slice(1), 'family' in e && e.family && 'Family event'].filter(Boolean).join(', ')
            return (
              <li key={e.id} className="grid grid-cols-[5.25rem_1fr] gap-3 py-3">
                <span className="pt-px text-sm font-semibold text-gold-deep">{when || 'Time soon'}</span>
                <span><span className="block font-bold leading-snug">{e.title}</span>{note && <span className="mt-0.5 block text-sm text-muted">{note}</span>}</span>
              </li>
            )
          })}
        </ol>
        <div className="border-t border-line pt-3">
          <p className="text-sm font-semibold text-palm">What to wear</p>
          <p className="mt-0.5 font-bold">{day.dress}</p>
          <div className="mt-1.5 flex items-center gap-2.5 text-sm text-muted">
            <span className="flex gap-1" aria-hidden>{day.swatches.map(c => <i key={c} className="size-4 rounded-full border border-black/10" style={{ background: c }} />)}</span>
            One outfit for the whole day
          </div>
        </div>
        {waiting && <p className="mt-4 text-sm text-muted">{day.tentative ? 'This day is still tentative. We’ll confirm it and add exact times here.' : 'We’ll add exact times and the muhurat here once they’re fixed.'}</p>}
      </> : <p className="mt-2 text-sm text-ink-soft">{day.teaser} Exact timings arrive on {fmtDate(phaseInfo(2).unlock)}.</p>}
      <AddToCalendar className="mt-4 w-full" />
    </Card>
  )
}

function Rituals({ dayId }: { dayId: string }) {
  if (!isUnlocked(2)) return null
  return (
    <Card>
      <H3>New to Gujarati weddings?</H3>
      <p className="mt-1 text-sm text-muted">Tap a ritual to see what it means.</p>
      <div className="mt-2 divide-y divide-line">
        {RITUALS.filter(r => r.day === dayId).map(r => (
          <details key={r.name} className="group py-1">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-bold"><span className="flex-1">{r.name}</span><span className="text-xl text-action transition-transform group-open:rotate-45">+</span></summary>
            <p className="pb-3 text-sm text-ink-soft">{r.text}</p>
          </details>
        ))}
      </div>
    </Card>
  )
}

/** Where the chosen day happens. Uses Apple Maps on iPhone, Google Maps elsewhere. */
function Venue({ id, online }: { id: VenueId; online: boolean }) {
  const v = VENUES[id]
  const apple = `https://maps.apple.com/?q=${encodeURIComponent(v.name)}&address=${encodeURIComponent(v.address)}`
  return (
    <Card>
      <h3 className="font-display text-2xl font-bold leading-tight">{v.name}</h3>
      <p className="mt-1 text-sm text-muted">{v.address}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-soft marker:text-gold">{v.notes.map(n => <li key={n}>{n}</li>)}</ul>
      {online
        ? <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-cream" style={{ aspectRatio: '4 / 3' }}>
            <iframe key={id} title={`Map to ${v.name}`} src={v.embed} className="block size-full border-0" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        : <div className="mt-4 rounded-2xl border border-dashed border-line bg-cream p-4 text-sm"><p className="flex items-center gap-2 font-bold"><Icon name="wifi" className="size-5" />Map needs signal</p><p className="mt-1 text-muted">Show this address to your driver: {v.address}</p></div>}
      <div className="mt-3 flex flex-wrap gap-2">
        {isIOS() ? <>
          <Btn href={apple}>Open in Apple Maps</Btn>
          <Btn variant="ghost" href={v.maps}>Google Maps</Btn>
        </> : <Btn href={v.maps}>Open in Maps</Btn>}
        {v.phone && <Btn variant="ghost" href={`tel:${v.phone}`}><Icon name="phone" className="size-[18px]" />Call venue</Btn>}
      </div>
    </Card>
  )
}
