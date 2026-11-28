import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ } from '../config'
import { MagazineBook } from '../components/MagazineBook'
import { PushToggle } from '../components/PushToggle'
import { TeamScore } from '../components/TeamScore'
import { Card, Eyebrow } from '../components/ui'
import { fetchStatus, useAnnouncements, usePoll } from '../lib/live'
import { currentPhase } from '../lib/phase'

// Home = the magazine front door, then a simple menu grid. Every other screen uses the normal app style.
const MENU = [
  { to: '/schedule', emoji: '🗓️', title: 'Schedule' },
  { to: '/rsvp', emoji: '💌', title: 'RSVP' },
  { to: '/travel', emoji: '🚕', title: 'Travel' },
  { to: '/family', emoji: '🌳', title: 'Family tree' },
  { to: '/chat', emoji: '💬', title: 'Chat' },
  { to: '/photos', emoji: '📸', title: 'Photos' },
  { to: '/quiz', emoji: '🎯', title: 'Couple quiz' },
  { to: '/pureblood', emoji: '🧪', title: 'Pureblood test' },
  { to: '/bingo', emoji: '🎲', title: 'Bingo' },
  { to: '/hunt', emoji: '🔎', title: 'Scavenger hunt' },
  { to: '/live', emoji: '📡', title: 'Live' },
  { to: '/capsule', emoji: '✉️', title: 'Time capsule' },
]
const TICKER = ['Hetansh & Shrishti', '29 · 05 · 2027', 'Flag’s Banquet, Malad', 'Save the date', 'Pilvai purebloods', 'Mumbai']

export default function Home() {
  const phase = currentPhase()
  return (
    <div className="space-y-6 pt-5">
      <div className="grid grid-cols-2 gap-2.5">
        <Link to="/rsvp" className="rounded-2xl bg-rani px-4 py-3.5 text-center font-bold text-white">RSVP</Link>
        <Link to="/schedule" className="rounded-2xl border border-line bg-paper px-4 py-3.5 text-center font-bold text-maroon">Dates & venue</Link>
      </div>

      <MagazineBook />

      <div className="-mx-4 overflow-hidden bg-ink py-2.5 text-cream" aria-hidden>
        <div className="ticker">
          {[0, 1].map(k => (
            <span key={k} className="flex shrink-0">
              {TICKER.map(t => <span key={t + k} className="mx-4 shrink-0 whitespace-nowrap font-display text-lg font-bold italic">{t} <span className="not-italic text-rani">✦</span></span>)}
            </span>
          ))}
        </div>
      </div>

      {/* menu grid */}
      <Card>
        <Eyebrow>Everything in the app</Eyebrow>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {MENU.map((m, i) => (
            <motion.div key={m.to} className="h-full" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
              <Link to={m.to} className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-cream px-2 py-3 text-center active:scale-95">
                <span className="block text-2xl">{m.emoji}</span>
                <span className="mt-1 block text-[12px] font-bold">{m.title}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Card>

      <LiveBanners phase={phase} />
      <PushToggle />
      <Faq />

      <footer className="pb-2 text-center">
        <Link to="/story" className="font-hand text-xl text-rani underline decoration-gold underline-offset-4">replay our story ↻</Link>
        <p className="mt-2 text-xs text-muted">Made with love (and a little automation) by the groom.</p>
      </footer>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Card>
      <Eyebrow>Good to know</Eyebrow>
      <div className="mt-2 divide-y divide-line">
        {FAQ.map((f, i) => (
          <div key={f.q}>
            <button className="flex w-full items-center justify-between gap-3 py-3 text-left font-bold" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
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
  const status = usePoll(fetchStatus, phase >= 4 ? 15000 : 600000, [], 'status')
  if (phase < 3) return null
  const latest = list?.[0]
  return (
    <div className="space-y-3">
      {status?.text && (
        <Link to="/live" className="night flex items-center gap-3 rounded-3xl p-4 text-cream">
          <motion.span className="size-2.5 shrink-0 rounded-full bg-rani" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="min-w-0 flex-1"><span className="block text-[10px] font-extrabold uppercase tracking-widest text-gold">Happening now</span>
            <span className="block truncate font-display text-xl font-bold">{status.text}</span></span>
          <span className="text-gold">›</span>
        </Link>
      )}
      {latest && (
        <Link to="/chat" className="block rounded-3xl border border-gold/60 bg-paper p-4">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-deep">📣 Latest update{unread > 0 ? ` · ${unread} new` : ''}</span>
          <span className="mt-0.5 block font-bold">{latest.title}</span>
        </Link>
      )}
      <TeamScore compact />
    </div>
  )
}
