import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ } from '../config'
import { MagazineBook } from '../components/MagazineBook'
import { PushToggle } from '../components/PushToggle'
import { TeamScore } from '../components/TeamScore'
import { Eyebrow } from '../components/ui'
import { fetchStatus, useAnnouncements, usePoll } from '../lib/live'
import { currentPhase } from '../lib/phase'

const TICKER = ['Hetansh & Shrishti', '29 · 05 · 2027', 'Flag’s Banquet, Malad', 'Save the date', 'Pilvai purebloods', 'Mumbai']

export default function Home() {
  const phase = currentPhase()
  return (
    <div className="space-y-8 pt-5">
      <div className="grid grid-cols-2 gap-2">
        <Link to="/rsvp" className="bg-rani px-4 py-4 text-center text-[13px] font-extrabold uppercase tracking-[.14em] text-white">RSVP →</Link>
        <Link to="/schedule" className="border border-ink px-4 py-4 text-center text-[13px] font-extrabold uppercase tracking-[.14em]">Dates & venue</Link>
      </div>
      <MagazineBook />

      {/* ticker */}
      <div className="-mx-4 overflow-hidden border-y-2 border-ink bg-ink py-2.5 text-cream" aria-hidden>
        <div className="ticker">
          {[0, 1].map(k => (
            <span key={k} className="flex shrink-0">
              {TICKER.map(t => <span key={t + k} className="mx-4 shrink-0 whitespace-nowrap font-display text-lg font-bold italic">{t} <span className="not-italic text-rani">✦</span></span>)}
            </span>
          ))}
        </div>
      </div>

      <LiveBanners phase={phase} />
      <PushToggle />
      <Faq />

      <footer className="text-center">
        <Link to="/story" className="font-display text-xl italic underline decoration-rani underline-offset-4">Replay our story</Link>
        <p className="mt-2 kicker text-muted">Made with love (and a little automation) by the groom</p>
      </footer>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="border-t-2 border-ink pt-4">
      <Eyebrow>Good to know</Eyebrow>
      <h2 className="mt-1 font-display text-[2.35rem] font-bold leading-none">Questions, answered</h2>
      <div className="mt-3 divide-y divide-ink/20 border-b border-ink/20">
        {FAQ.map((f, i) => (
          <div key={f.q}>
            <button className="flex w-full items-baseline gap-3 py-3.5 text-left" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span className="font-display text-lg font-bold text-rani">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 font-display text-lg font-bold leading-snug">{f.q}</span>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-2xl leading-none">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-4 pl-9 text-[15px] text-ink-soft">
                  {f.a}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Phase 3+: latest announcement + team battle. Phase 4: "happening now" ticker. */
function LiveBanners({ phase }: { phase: number }) {
  const { list, unread } = useAnnouncements()
  const status = usePoll(fetchStatus, phase >= 4 ? 15000 : 600000, [], 'status')
  if (phase < 3) return null
  const latest = list?.[0]
  return (
    <div className="space-y-3">
      {status?.text && (
        <Link to="/live" className="flex items-center gap-3 bg-ink p-4 text-cream">
          <motion.span className="size-2.5 shrink-0 rounded-full bg-rani" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="min-w-0 flex-1"><span className="kicker block text-cream/70">Happening now</span>
            <span className="block truncate font-display text-xl font-bold">{status.text}</span></span>
          <span>→</span>
        </Link>
      )}
      {latest && (
        <Link to="/chat" className="block border-l-4 border-rani bg-paper p-4">
          <span className="kicker text-rani">Latest update{unread > 0 ? ` · ${unread} new` : ''}</span>
          <span className="mt-1 block font-display text-xl font-bold leading-snug">{latest.title}</span>
        </Link>
      )}
      <TeamScore compact />
    </div>
  )
}
