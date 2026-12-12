import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ } from '../config'
import crest from '../assets/crest.webp'
import { MagazineBook } from '../components/MagazineBook'
import { PushToggle } from '../components/PushToggle'
import { Card } from '../components/ui'
import { fetchStatus, useAnnouncements, usePoll } from '../lib/live'
import { currentPhase, datePhase, dayOfOpen } from '../lib/phase'
import { Icon } from '../components/Icon'
import { FEATURES } from '../lib/features'
import { inviteCode, isMine } from '../lib/guest'
import { getInvite, type Invite } from '../lib/supabase'

// Home = the magazine front door, then every feature as a tile. The RSVP ask sits on top only until it's answered.
// RSVP has its own spot on Home and a tab, so the tiles are everything else (12, a full grid).
const tiles = FEATURES.filter(f => f.to !== '/rsvp')

export default function Home() {
  const phase = currentPhase()
  const liveNow = dayOfOpen()
  const { inv, rsvpTo } = useMyInvite()
  return (
    <div className="space-y-6 pt-5">
      {inv !== undefined && !inv?.rsvp && <AskRsvp inv={inv} to={rsvpTo} />}

      <div className="space-y-1">
        <MagazineBook />
        {inv?.rsvp && <MyReply rsvp={inv.rsvp} to={rsvpTo} />}
      </div>

      <section>
        <h3 className="mb-2 px-1 text-sm font-bold text-palm">Everything in the app</h3>
        <div className="grid grid-cols-3 gap-2">
          {tiles.map((f, i) => (
            <motion.div key={f.to} className="h-full" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025, duration: 0.2 }}>
              <Link to={f.to} className="relative flex h-full min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-paper px-1.5 py-3 text-center active:scale-95 active:bg-cream">
                <span className="grid size-10 place-items-center rounded-xl bg-petal/60 text-palm"><Icon name={f.icon} className="size-[22px]" /></span>
                <span className="text-[13px] font-bold leading-tight">{f.short ?? f.title}</span>
                {f.group === 'day' && !liveNow && <span className="text-xs font-semibold text-muted">from 28 May</span>}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <LiveBanners phase={phase} />
      <PushToggle />
      <Faq />

      <footer className="pb-2 pt-4 text-center">
        <img src={crest} alt="SH, Shrishti and Hetansh" className="mx-auto mb-3 w-52" width={752} height={612} loading="lazy" />
        <Link to="/story" className="inline-block py-2 font-hand text-xl text-lotus underline decoration-gold underline-offset-4">replay our story</Link>
        <p className="mt-2 text-xs text-muted">Made with love (and a little automation) by the groom.</p>
        <p className="mt-1 text-xs text-muted/80">Version {__BUILD__}</p>
      </footer>
    </div>
  )
}

/** The guest's invite and reply, shared by the two spots on Home that show it. undefined = loading, null = none on this phone. */
function useMyInvite() {
  const code = inviteCode()
  const [inv, setInv] = useState<Invite | null | undefined>(code ? undefined : null)
  useEffect(() => { if (code) getInvite(code).then(setInv).catch(() => setInv(null)) }, [code])
  // A forwarded link may carry someone else's reply: don't show it here until this phone says it's theirs.
  if (inv?.rsvp && !isMine()) return { inv: null, rsvpTo: '/rsvp' }
  return { inv, rsvpTo: '/rsvp' }
}

/** Top of Home, only until the family has replied: greet them and ask. */
function AskRsvp({ inv, to }: { inv: Invite | null; to: string }) {
  return (
    <div>
      {inv && <p className="mb-2 px-1 font-display text-2xl font-bold">Kem cho, {inv.display_name}</p>}
      <div className="grid grid-cols-2 gap-2.5">
        <Link to={to} className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-4 py-3 text-center font-bold text-on-action"><Icon name="envelope" className="size-5" />RSVP</Link>
        <Link to="/schedule" className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-paper px-4 py-3 text-center font-bold text-palm"><Icon name="calendar" className="size-5" />Dates & venue</Link>
      </div>
    </div>
  )
}

/** Once they've replied: one quiet line under the magazine. The whole line opens the reply. */
function MyReply({ rsvp, to }: { rsvp: NonNullable<Invite['rsvp']>; to: string }) {
  const coming = Object.values(rsvp.events ?? {}).filter(e => e.coming)
  const heads = coming.reduce((m, e) => Math.max(m, e.count || 0), 0)
  return (
    <Link to={to} className="flex min-h-11 items-center justify-center gap-2 text-[15px] active:opacity-70">
      <Icon name="check" className="size-5 shrink-0 text-palm" />
      <span className="font-bold">{coming.length ? `You’re coming${heads ? `, ${heads} ${heads === 1 ? 'guest' : 'guests'}` : ''}` : 'You’ve replied: can’t make it'}</span>
      <span className="text-sm text-palm underline decoration-gold underline-offset-4">Change reply</span>
    </Link>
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
              {f.q}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-xl text-action">+</motion.span>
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
          <motion.span className="size-2.5 shrink-0 rounded-full bg-lotus" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-gold">Happening now</span>
            <span className="block truncate font-display text-xl font-bold">{status.text}</span></span>
          <Icon name="arrow" className="size-5 text-gold" />
        </Link>
      )}
      {latest && (
        <Link to="/chat" className="block rounded-3xl border border-gold/60 bg-paper p-4">
          <span className="text-sm font-semibold text-palm">Latest update{unread > 0 ? ` (${unread} new)` : ''}</span>
          <span className="mt-0.5 block font-bold">{latest.title}</span>
        </Link>
      )}
    </div>
  )
}
