import { motion } from 'motion/react'
import { Icon } from '../components/Icon'
import { useState } from 'react'
import { isIOS } from '../lib/install'
import { DAYS, EVENTS, RITUALS, VENUES, type VenueId } from '../config'
import { AddToCalendar } from '../components/AddToCalendar'
import { useOnline } from '../lib/online'
import { Btn, Card, Eyebrow, H2, LockedTile, H3 } from '../components/ui'
import { isUnlocked, fmtDate, phaseInfo } from '../lib/phase'

export default function Schedule() {
  const online = useOnline()
  const full = isUnlocked(2)
  return (
    <div className="space-y-5 pt-6">
      <div><H2>Two days of celebration</H2><AddToCalendar className="mt-3" /></div>

      {DAYS.map((d, i) => {
        const v = VENUES[d.venue]
        const events = EVENTS.filter(e => e.day === d.id)
        return (
          <Card key={d.id} delay={i * 0.08}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-lotus">{d.label}</p>
                <h3 className="mt-1 font-display text-2xl font-bold">{d.title}</h3>
              </div>
              {d.tentative && <span className="shrink-0 rounded-md bg-marigold/25 px-2 py-1 text-xs font-bold text-gold-deep">Tentative</span>}
            </div>
            <p className="mt-2 text-sm text-ink-soft">{d.teaser}</p>
            <div className="mt-3 flex gap-2 text-sm">
              <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-lotus" />
              <p><span className="font-bold">{v.name}</span><br /><span className="text-muted">{v.address}</span></p>
            </div>

            {full ? (
              <ol className="relative mt-4 space-y-3 border-l-2 border-gold/50 pl-4">
                {events.map(e => (
                  <motion.li key={e.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="relative">
                    <span className="absolute -left-[23px] top-1 size-3 rounded-full border-2 border-paper bg-gold" />
                    <p className="text-xs font-bold text-lotus">{e.time}</p>
                    <p className="font-bold">{e.title} {'family' in e && e.family && <span className="text-xs font-semibold text-muted">(family)</span>}</p>
                    {e.dress !== '—' && (
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                        <span className="flex gap-1">{e.swatches.map(c => <i key={c} className="size-3.5 rounded-full border border-black/10" style={{ background: c }} />)}</span>
                        {e.dress}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-sm text-muted">Exact timings and dress codes arrive on {fmtDate(phaseInfo(2).unlock)}.</p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {v.maps && <Btn variant="ghost" href={v.maps}><Icon name="directions" className="size-[18px]" />Directions</Btn>}
            </div>
          </Card>
        )
      })}

      <VenueMap online={online} />

      <Card>
        <Eyebrow>New to Gujarati weddings?</Eyebrow>
        <H3 className="mt-0.5 text-2xl">What’s happening in the mandap</H3>
        {full ? (
          <div className="mt-2 divide-y divide-line">
            {RITUALS.map(r => (
              <details key={r.name} className="group py-1">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-bold"><Icon name="lamp" className="size-[18px] shrink-0 text-gold-deep" /><span className="flex-1">{r.name}</span><span className="text-xl text-lotus transition-transform group-open:rotate-45">+</span></summary>
                <p className="pb-3 pl-[26px] text-sm text-ink-soft">{r.text}</p>
              </details>
            ))}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['Jaan', 'Ponkhvu', 'Mangal Fera'].map(t => <LockedTile key={t} emoji="🪔" title={t} when={fmtDate(phaseInfo(2).unlock)} />)}
          </div>
        )}
      </Card>
    </div>
  )
}

/** Venue card with a Flag's / Kalpataru toggle. Uses Apple Maps on iPhone, Google Maps elsewhere. */
function VenueMap({ online }: { online: boolean }) {
  const [id, setId] = useState<VenueId>('flags')
  const v = VENUES[id]
  const apple = `https://maps.apple.com/?q=${encodeURIComponent(v.name)}&address=${encodeURIComponent(v.address)}`
  return (
    <Card>
      <H3>The venues</H3>
      <div role="tablist" aria-label="Choose venue" className="mt-2 grid grid-cols-2 gap-1 rounded-full bg-line/70 p-1">
        {(['flags', 'hall'] as VenueId[]).map(k => (
          <button key={k} role="tab" aria-selected={id === k} onClick={() => setId(k)}
            className={`relative rounded-full px-3 py-2.5 text-sm font-bold ${id === k ? 'text-white' : 'text-ink-soft'}`}>
            {id === k && <motion.span layoutId="venue-pill" className="absolute inset-0 rounded-full bg-lotus" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{k === 'flags' ? '29 May · Flag’s' : '28 May · Kalpataru'}</span>
          </button>
        ))}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold">{v.name}</h3>
      <p className="text-sm text-muted">{v.address}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-gold">{v.notes.map(n => <li key={n}>{n}</li>)}</ul>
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
