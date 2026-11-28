import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COUPLE, DAYS, FAQ, PHASES, VENUES } from '../config'
import { Couple } from '../components/Characters'
import { Countdown, Petals, Sparkles } from '../components/Decor'
import { Btn, Card, Eyebrow, H2, LockedTile } from '../components/ui'
import { AddToCalendar } from '../components/AddToCalendar'
import { TeamScore } from '../components/TeamScore'
import { PushToggle } from '../components/PushToggle'
import { Crest } from '../components/Crest'
import { fetchStatus, useAnnouncements, usePoll } from '../lib/live'
import { currentPhase, fmtDate } from '../lib/phase'
import engagement from '../assets/engagement.jpeg'
import bandhani from '../assets/bandhani.jpeg'
import cafe from '../assets/cafe.jpeg'
import garden from '../assets/garden.jpeg'
import nightOut from '../assets/night-out.jpeg'
import whiteDress from '../assets/white-dress.jpeg'
import yacht from '../assets/yacht.jpeg'
import selfie from '../assets/selfie.jpeg'

const MOMENTS = [
  { src: yacht, cap: 'set sail ⛵' }, { src: bandhani, cap: 'festive mode' }, { src: cafe, cap: 'date night' },
  { src: selfie, cap: 'us, always' }, { src: whiteDress, cap: 'Sunday best' }, { src: garden, cap: 'Gujju glam' }, { src: nightOut, cap: 'late nights' },
]

const FEATURES = [
  { phase: 1, emoji: '💌', title: 'RSVP', to: '/rsvp' },
  { phase: 1, emoji: '🧪', title: 'Pureblood test', to: '/pureblood' },
  { phase: 1, emoji: '🎬', title: 'Our story', to: '/story' },
  { phase: 2, emoji: '🪔', title: 'Rituals', to: '/schedule' },
  { phase: 2, emoji: '🚕', title: 'Travel desk', to: '/travel' },
  { phase: 2, emoji: '🌳', title: 'Family tree', to: '/family' },
  { phase: 3, emoji: '💬', title: 'Chat', to: '/chat' },
  { phase: 3, emoji: '🎯', title: 'Couple quiz', to: '/quiz' },
  { phase: 1, emoji: '💌', title: 'Time capsule', to: '/capsule' },
  { phase: 4, emoji: '📸', title: 'Live albums', to: '/photos' },
  { phase: 4, emoji: '📍', title: 'Scavenger hunt', to: '/hunt' },
  { phase: 4, emoji: '📣', title: 'Live updates', to: '/live' },
] as const

export default function Home() {
  const phase = currentPhase()
  const [flip, setFlip] = useState(false)
  return (
    <div className="space-y-5">
      <Petals count={10} />
      {/* hero */}
      <header className="relative pt-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="mx-auto mb-3 w-40"><Crest showNames={false} className="w-full" /></motion.div>
        <Eyebrow>28 – 29 May 2027 · Mumbai</Eyebrow>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring' }}
          className="mt-4 font-display text-[clamp(3rem,15vw,4.6rem)] font-bold leading-[.92] tracking-tight text-ink">
          {COUPLE.groom}<br /><span className="gold-text italic font-normal">&amp;</span> {COUPLE.bride}
        </motion.h1>
        <p className="mt-3 font-hand text-2xl text-rani">are getting married!</p>
        {COUPLE.hashtag && <p className="mt-1 text-sm font-bold text-gold-deep">{COUPLE.hashtag}</p>}

        {/* arch frame: tap to flip between photo and cartoon */}
        <button onClick={() => setFlip(f => !f)} aria-label="Flip between photo and cartoon" className="relative mx-auto mt-6 block w-[78%] max-w-[330px] [perspective:1000px]">
          <div className="absolute inset-x-3 -bottom-3 top-3 rounded-t-[200px] rounded-b-md border border-[#d8c89a]" />
          <motion.div className="relative aspect-[4/5] [transform-style:preserve-3d]" animate={{ rotateY: flip ? 180 : 0 }} transition={{ type: 'spring', stiffness: 70, damping: 14 }}>
            <div className="absolute inset-0 overflow-hidden rounded-t-[200px] rounded-b-md shadow-xl [backface-visibility:hidden]">
              <img src={engagement} alt="Hetansh and Shrishti at their engagement" className="h-full w-full object-cover object-[50%_25%]" />
            </div>
            <div className="night absolute inset-0 flex items-end overflow-hidden rounded-t-[200px] rounded-b-md p-4 shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <Sparkles count={10} />
              <Couple className="w-full" />
            </div>
          </motion.div>
          <span className="absolute -right-2 bottom-6 rotate-6 rounded-full bg-gold px-3 py-1 font-hand text-lg font-bold text-plum shadow">tap me!</span>
        </button>

        <div className="mt-9"><Countdown /></div>
        <p className="mt-2 text-xs font-semibold text-muted">until we say “I do” on 29 May 2027</p>
      </header>

      <LiveBanners phase={phase} />

      {/* polaroid strip */}
      <section aria-label="Our moments" className="-mx-4">
        <Eyebrow className="px-4">A few of our favourite moments</Eyebrow>
        <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-6 pb-6 pt-4">
          {MOMENTS.map((m, i) => (
            <motion.figure key={m.cap} className="w-40 shrink-0 snap-center bg-white p-2 pb-1 shadow-[0_14px_30px_-16px_rgba(59,15,58,.5)]"
              initial={{ rotate: i % 2 ? 3 : -3, y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
              whileHover={{ rotate: 0, scale: 1.04 }} whileTap={{ rotate: 0, scale: 1.04 }} transition={{ type: 'spring', stiffness: 200, damping: 15, delay: i * 0.05 }}>
              <img src={m.src} alt={m.cap} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
              <figcaption className="py-1 text-center font-hand text-xl text-ink">{m.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* days */}
      <Card>
        <Eyebrow>Save the dates</Eyebrow>
        <div className="mt-3 space-y-3">
          {DAYS.map(d => (
            <Link key={d.id} to="/schedule" className="flex items-center gap-4 rounded-2xl bg-cream p-3">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-plum text-center text-cream">
                <div><b className="block font-display text-2xl leading-none text-gold">{d.date.slice(8)}</b><span className="text-[10px] font-bold tracking-widest">MAY</span></div>
              </div>
              <div className="min-w-0">
                <p className="font-bold text-ink">{d.title} {d.tentative && <span className="ml-1 rounded-md bg-marigold/25 px-1.5 py-0.5 text-[10px] font-bold uppercase text-gold-deep">tentative</span>}</p>
                <p className="truncate text-sm text-muted">{VENUES[d.venue].name}</p>
              </div>
            </Link>
          ))}
        </div>
        <AddToCalendar className="mt-4 w-full" />
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Btn href="#/rsvp">💌 RSVP</Btn>
          <Btn variant="ghost" href={VENUES.flags.maps}>📍 Directions</Btn>
        </div>
      </Card>

      <PushToggle />

      {/* pureblood teaser */}
      <Card className="night relative overflow-hidden text-cream">
        <Sparkles count={8} />
        <Eyebrow className="text-gold">Family-certified fun</Eyebrow>
        <h3 className="mt-2 font-display text-2xl font-bold">Are you a Pilvai Pureblood?</h3>
        <p className="mt-1 text-sm text-white/75">Six questions. One ancient test. Find your blood status and your snack house: Khaman, Thepla, Fafda or Khandvi.</p>
        <Btn variant="gold" href="#/pureblood" className="mt-4">Take the test 🧪</Btn>
      </Card>

      {/* roadmap */}
      <Card>
        <Eyebrow>What’s inside</Eyebrow>
        <H2>More unlocks as the big day gets closer</H2>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {FEATURES.map(f => {
            const p = PHASES.find(x => x.id === f.phase)!
            return f.phase <= phase && 'to' in f
              ? <Link key={f.title} to={f.to} className="rounded-2xl border border-line bg-cream px-2 py-3 text-center"><span className="block text-2xl">{f.emoji}</span><span className="mt-1 block text-[12px] font-bold">{f.title}</span></Link>
              : f.phase <= phase
                ? <div key={f.title} className="rounded-2xl border border-line bg-cream px-2 py-3 text-center opacity-80"><span className="block text-2xl">{f.emoji}</span><span className="mt-1 block text-[12px] font-bold">{f.title}</span><span className="text-[10px] text-muted">coming soon</span></div>
                : <LockedTile key={f.title} emoji={f.emoji} title={f.title} when={fmtDate(p.unlock)} />
          })}
        </div>
        <ol className="mt-5 space-y-2">
          {PHASES.map(p => (
            <li key={p.id} className={`flex gap-3 rounded-2xl p-3 ${p.id === phase ? 'bg-blush/50' : ''}`}>
              <span className="text-xl">{p.id <= phase ? p.emoji : '🔒'}</span>
              <div>
                <p className="text-sm font-bold">{p.name} <span className="font-semibold text-muted">· {p.id <= phase ? 'live' : fmtDate(p.unlock)}</span></p>
                <p className="text-xs text-muted">{p.blurb}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Faq />
      <footer className="pb-4 pt-2 text-center">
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
            <button className="flex w-full items-center justify-between py-3 text-left font-bold" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              {f.q}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-xl text-rani">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-3 text-sm text-ink-soft">
                  {f.a}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Card>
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
      {phase >= 4 && status?.text && (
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
