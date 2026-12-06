import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Eyebrow, H2 } from '../components/ui'
import { TeamScore } from '../components/TeamScore'
import { currentPhase, fmtDate, phaseInfo } from '../lib/phase'
import type { PhaseId } from '../config'
import { isStandalone, openInstall } from '../lib/install'

const ITEMS: { to?: string; emoji: string; title: string; blurb: string; phase: PhaseId }[] = [
  { to: '/pureblood', emoji: '🧪', title: 'Pilvai Pureblood test', blurb: 'Find your blood status and snack house', phase: 1 },
  { to: '/family', emoji: '🌳', title: 'Family tree', blurb: 'Who’s who across both Shah families', phase: 2 },
  { to: '/story', emoji: '🎬', title: 'Our story', blurb: 'Replay the save-the-date', phase: 1 },
  { to: '/capsule', emoji: '💌', title: 'Time capsule', blurb: 'A letter we’ll open on our first anniversary', phase: 1 },
  { to: '/quiz', emoji: '🎯', title: 'How well do you know us?', blurb: 'The couple quiz, with a leaderboard', phase: 3 },
  { to: '/chat', emoji: '💬', title: 'Chat & updates', blurb: 'Group chat and announcements', phase: 3 },
  { to: '/travel', emoji: '🚕', title: 'Travel desk', blurb: 'Arrivals board & cab buddies', phase: 2 },
  { to: '/bingo', emoji: '🎲', title: 'Wedding bingo', blurb: 'Spot the moments, complete lines, score for your team', phase: 4 },
  { to: '/hunt', emoji: '📸', title: 'Photo scavenger hunt', blurb: 'Snap the moments, win points for your side', phase: 4 },
  { to: '/photos', emoji: '🖼️', title: 'Live photo albums', blurb: 'Everyone’s photos from every event', phase: 4 },
  { to: '/live', emoji: '📡', title: 'Live on the day', blurb: 'Ritual tracker, emoji to the big screen, livestream', phase: 4 },
]

export default function Fun() {
  const phase = currentPhase()
  return (
    <div className="space-y-5 pt-6">
      <div><Eyebrow>Everything in the app</Eyebrow><H2>More</H2></div>
      {!isStandalone() && (
        <button onClick={openInstall} className="flex w-full items-center gap-4 rounded-3xl bg-ink p-4 text-left text-cream">
          <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="size-14 shrink-0 rounded-2xl" />
          <span className="min-w-0 flex-1"><span className="block font-bold">Install the app</span><span className="block text-sm text-cream/70">Home screen, full-screen, live alerts</span></span>
          <span className="rounded-full bg-rani px-4 py-2 text-sm font-bold">Install</span>
        </button>
      )}
      {phase >= 3 && <TeamScore />}
      <div className="grid gap-3">
        {ITEMS.map((it, i) => {
          const open = it.phase <= phase && it.to
          const body = (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileTap={open ? { scale: 0.98 } : undefined}
              className={`flex items-center gap-4 rounded-3xl border p-4 ${open ? 'border-line bg-paper shadow-[0_14px_30px_-24px_rgba(59,15,58,.6)]' : 'border-dashed border-line bg-cream/60'}`}>
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl text-3xl ${open ? 'bg-blush/60' : 'bg-line/60 grayscale'}`}>{it.emoji}</span>
              <div className="min-w-0 flex-1"><p className="font-bold">{it.title}</p><p className="text-sm text-muted">{open ? it.blurb : `🔒 Unlocks ${fmtDate(phaseInfo(it.phase).unlock)}`}</p></div>
              {open && <span className="text-xl text-rani">›</span>}
            </motion.div>
          )
          return open ? <Link key={it.title} to={it.to!}>{body}</Link> : <div key={it.title}>{body}</div>
        })}
      </div>
    </div>
  )
}
