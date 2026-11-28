import { motion } from 'motion/react'
import { DAYS, EVENTS, RITUALS, VENUES } from '../config'
import { AddToCalendar } from '../components/AddToCalendar'
import { googleCalendarUrl } from '../lib/calendar'
import { useOnline } from '../lib/online'
import { Btn, Card, Eyebrow, H2, LockedTile } from '../components/ui'
import { isUnlocked, fmtDate, phaseInfo } from '../lib/phase'

export default function Schedule() {
  const online = useOnline()
  const full = isUnlocked(2)
  return (
    <div className="space-y-5 pt-6">
      <div><Eyebrow>The plan</Eyebrow><H2>Two days of celebration</H2><AddToCalendar className="mt-3" /></div>

      {DAYS.map((d, i) => {
        const v = VENUES[d.venue]
        const events = EVENTS.filter(e => e.day === d.id)
        return (
          <Card key={d.id} delay={i * 0.08}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-rani">{d.label}</p>
                <h3 className="mt-1 font-display text-2xl font-bold">{d.title}</h3>
              </div>
              {d.tentative && <span className="shrink-0 rounded-md bg-marigold/25 px-2 py-1 text-[10px] font-extrabold uppercase text-gold-deep">tentative</span>}
            </div>
            <p className="mt-2 text-sm text-ink-soft">{d.teaser}</p>
            <div className="mt-3 rounded-2xl bg-cream p-3 text-sm">
              <p className="font-bold">📍 {v.name}</p>
              <p className="text-muted">{v.address}</p>
            </div>

            {full ? (
              <ol className="relative mt-4 space-y-3 border-l-2 border-gold/50 pl-4">
                {events.map(e => (
                  <motion.li key={e.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
                    <span className="absolute -left-[23px] top-1 size-3 rounded-full border-2 border-paper bg-gold" />
                    <p className="text-xs font-bold text-rani">{e.time}</p>
                    <p className="font-bold">{e.title} {'family' in e && e.family && <span className="text-[10px] font-bold text-muted">(family)</span>}</p>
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
              <p className="mt-3 rounded-xl border border-dashed border-line p-3 text-center text-xs font-semibold text-muted">
                🔒 Detailed timings & dress codes unlock on {fmtDate(phaseInfo(2).unlock)}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {v.maps && <Btn variant="ghost" href={v.maps}>🗺️ Directions</Btn>}
              <Btn variant="ghost" href={googleCalendarUrl(d)}>🗓️ Google Calendar</Btn>
            </div>
          </Card>
        )
      })}

      <Card>
        <Eyebrow>The venue</Eyebrow>
        <h3 className="mt-1 font-display text-2xl font-bold">{VENUES.flags.name}</h3>
        <p className="text-sm text-muted">{VENUES.flags.address}</p>
        <ul className="mt-3 space-y-1 text-sm">{VENUES.flags.notes.map(n => <li key={n}>✦ {n}</li>)}</ul>
        {online
          ? <iframe title="Map to Flag's Banquet" src={VENUES.flags.embed} loading="lazy" className="mt-4 h-56 w-full rounded-2xl border border-line" />
          : <div className="mt-4 rounded-2xl border border-dashed border-line bg-cream p-4 text-sm"><p className="font-bold">📶 Map needs signal</p><p className="mt-1 text-muted">Show this address to your driver: {VENUES.flags.address}</p></div>}
        <div className="mt-3 flex gap-2">
          <Btn href={VENUES.flags.maps}>Open in Maps</Btn>
          <Btn variant="ghost" href={`tel:${VENUES.flags.phone}`}>📞 Venue</Btn>
        </div>
      </Card>

      <Card>
        <Eyebrow>New to Gujarati weddings?</Eyebrow>
        <H2>What’s happening in the mandap</H2>
        {full ? (
          <div className="mt-3 grid gap-2">
            {RITUALS.map(r => (
              <details key={r.name} className="group rounded-2xl bg-cream p-3">
                <summary className="cursor-pointer list-none font-bold">🪔 {r.name}<span className="float-right text-rani group-open:rotate-45">+</span></summary>
                <p className="mt-1 text-sm text-ink-soft">{r.text}</p>
              </details>
            ))}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['Pithi', 'Ponkhvu', 'Mangal Fera'].map(t => <LockedTile key={t} emoji="🪔" title={t} when={fmtDate(phaseInfo(2).unlock)} />)}
          </div>
        )}
      </Card>
    </div>
  )
}
