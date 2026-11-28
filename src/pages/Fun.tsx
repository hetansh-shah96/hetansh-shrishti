import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { TeamScore } from '../components/TeamScore'
import { MAGAZINE } from '../lib/magazine'
import { currentPhase } from '../lib/phase'

// Contents page: every section of the app as a magazine table of contents.
const BLURB: Record<string, string> = {
  '/schedule': 'Both days, timings, rituals explained',
  '/rsvp': 'Tell us you’re coming',
  '/travel': 'Arrivals board, cab buddies, where to stay',
  '/family': 'Two Shah families, decoded',
  '/chat': 'Updates from us, chat with everyone',
  '/quiz': 'Ten questions, one leaderboard',
  '/pureblood': 'Find your blood status and snack house',
  '/bingo': 'Spot the moments on the day',
  '/hunt': 'Snap it to score it',
  '/photos': 'Everyone’s photos, every event',
  '/live': 'Ritual tracker, emoji to the big screen',
  '/capsule': 'A letter we open on our first anniversary',
}

export default function Fun() {
  const phase = currentPhase()
  const pages = MAGAZINE.filter(p => p.path !== '/home' && p.path !== '/fun')
  return (
    <div className="pt-6">
      <p className="kicker text-rani">Everything in the app</p>
      <h1 className="font-display text-[3rem] font-bold leading-none tracking-tight">More</h1>
      <ol className="mt-6">
        {pages.map((p, k) => (
          <motion.li key={p.path} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.03 }}>
            <Link to={p.path} className="group block border-b border-ink/15 py-3">
              <span className="flex items-baseline gap-2">
                <span className="font-display text-[1.35rem] font-bold leading-tight group-hover:text-rani">{p.title}</span>
                <span className="flex-1 translate-y-[-4px] border-b-2 border-dotted border-ink/35" />
                <span className="font-display text-[1.35rem] font-bold text-rani">→</span>
              </span>
              <span className="kicker mt-1 block text-muted">{p.section} · {BLURB[p.path]}</span>
            </Link>
          </motion.li>
        ))}
        <li>
          <Link to="/story" className="group block border-b border-ink/15 py-3">
            <span className="flex items-baseline gap-2"><span className="font-display text-[1.35rem] font-bold italic group-hover:text-rani">Our story, animated</span>
              <span className="flex-1 translate-y-[-4px] border-b-2 border-dotted border-ink/35" /><span className="font-display text-[1.35rem] font-bold text-rani">▶</span></span>
            <span className="kicker mt-1 block text-muted">Special · the save-the-date film</span>
          </Link>
        </li>
      </ol>
      {phase >= 3 && <div className="mt-8"><TeamScore /></div>}
    </div>
  )
}
