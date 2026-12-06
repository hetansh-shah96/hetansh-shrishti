import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ } from '../config'
import { MagazineBook } from '../components/MagazineBook'
import { PushToggle } from '../components/PushToggle'
import { Card } from '../components/ui'
import { fetchStatus, useAnnouncements, usePoll } from '../lib/live'
import { currentPhase, datePhase, dayOfOpen } from '../lib/phase'
import { Icon } from '../components/Icon'
import { feature } from '../lib/features'
import { inviteCode } from '../lib/guest'
import { getInvite, type Invite } from '../lib/supabase'

// Home = the guest's own status, the magazine front door, then a few next steps. Everything else lives in More.
const NEXT_EARLY = ['/travel', '/quiz', '/capsule']
const NEXT_WEEK = ['/live', '/photos', '/bingo', '/hunt']

export default function Home() {
  const phase = currentPhase()
  const next = (dayOfOpen() ? NEXT_WEEK : NEXT_EARLY).map(feature)
  return (
    <div className="space-y-6 pt-5">
      <MyInvite />

      <MagazineBook />

      <section>
        <h3 className="mb-2 px-1 text-sm font-bold text-maroon">Next up</h3>
        <ul className="overflow-hidden rounded-3xl border border-line bg-paper">
          {next.map(f => (
            <li key={f.to} className="border-t border-line first:border-t-0">
              <Link to={f.to} className="flex min-h-16 items-center gap-4 px-4 py-3 active:bg-cream">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blush/60 text-maroon"><Icon name={f.icon} className="size-[22px]" /></span>
                <span className="min-w-0 flex-1"><span className="block font-bold">{f.title}</span><span className="block text-sm text-muted">{f.blurb}</span></span>
                <Icon name="arrow" className="size-5 shrink-0 text-rani" />
              </Link>
            </li>
          ))}
          <li className="border-t border-line"><Link to="/fun" className="flex min-h-12 items-center justify-center px-4 py-3 text-sm font-bold text-rani">See everything in the app</Link></li>
        </ul>
      </section>

      <LiveBanners phase={phase} />
      <PushToggle />
      <Faq />

      <footer className="pb-2 text-center">
        <Link to="/story" className="inline-block py-2 font-hand text-xl text-rani underline decoration-gold underline-offset-4">replay our story</Link>
        <p className="mt-2 text-xs text-muted">Made with love (and a little automation) by the groom.</p>
      </footer>
    </div>
  )
}

/** Top of Home: the guest's own RSVP state, so Home reflects what they've done. */
function MyInvite() {
  const code = inviteCode()
  const [inv, setInv] = useState<Invite | null | undefined>(code ? undefined : null)
  useEffect(() => { if (code) getInvite(code).then(setInv).catch(() => setInv(null)) }, [code])
  const r = inv?.rsvp
  const coming = r ? Object.values(r.events ?? {}).filter(e => e.coming) : []
  const heads = coming.reduce((m, e) => Math.max(m, e.count || 0), 0)
  const rsvpTo = code ? `/i/${code}/rsvp` : '/rsvp'
  if (inv === undefined) return <div className="h-[84px]" aria-hidden />
  if (r) return (
    <div className="flex items-center gap-3 rounded-3xl border border-line bg-paper p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf/15 text-leaf"><Icon name="check" /></span>
      <div className="min-w-0 flex-1">
        <p className="font-bold">{coming.length ? `You’re coming${heads ? `, ${heads} ${heads === 1 ? 'guest' : 'guests'}` : ''}` : 'Thanks for letting us know'}</p>
        <p className="text-sm text-muted">{inv!.display_name}</p>
      </div>
      <Link to={rsvpTo} className="min-h-11 shrink-0 rounded-full border border-line px-4 py-2.5 text-sm font-bold text-maroon">Edit</Link>
    </div>
  )
  return (
    <div>
      {inv && <p className="mb-2 px-1 font-display text-2xl font-bold">Kem cho, {inv.display_name}</p>}
      <div className="grid grid-cols-2 gap-2.5">
        <Link to={rsvpTo} className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-rani px-4 py-3 text-center font-bold text-white"><Icon name="envelope" className="size-5" />RSVP</Link>
        <Link to="/schedule" className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-paper px-4 py-3 text-center font-bold text-maroon"><Icon name="calendar" className="size-5" />Dates & venue</Link>
      </div>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Card>
      <h3 className="font-display text-2xl font-bold">Good to know</h3>
      <div className="mt-2 divide-y divide-line">
        {FAQ.map((f, i) => (
          <div key={f.q}>
            <button className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-bold" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              {f.q}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-xl text-rani">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-3 text-sm text-ink-soft">{f.a}</motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Card>
  )
}

/** Phase 3+: latest announcement + team battle. Phase 4: "happening now". */
function LiveBanners({ phase }: { phase: number }) {
  const { list, unread } = useAnnouncements()
  // "Happening now" is only real during wedding week, even when every feature is open early.
  const weddingWeek = datePhase() >= 4
  const status = usePoll(fetchStatus, weddingWeek ? 15000 : 600000, [], 'status')
  if (phase < 3) return null
  const latest = list?.[0]
  return (
    <div className="space-y-3">
      {weddingWeek && status?.text && (
        <Link to="/live" className="night flex items-center gap-3 rounded-3xl p-4 text-cream">
          <motion.span className="size-2.5 shrink-0 rounded-full bg-rani" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-gold">Happening now</span>
            <span className="block truncate font-display text-xl font-bold">{status.text}</span></span>
          <Icon name="arrow" className="size-5 text-gold" />
        </Link>
      )}
      {latest && (
        <Link to="/chat" className="block rounded-3xl border border-gold/60 bg-paper p-4">
          <span className="text-sm font-semibold text-maroon">Latest update{unread > 0 ? ` (${unread} new)` : ''}</span>
          <span className="mt-0.5 block font-bold">{latest.title}</span>
        </Link>
      )}
    </div>
  )
}
