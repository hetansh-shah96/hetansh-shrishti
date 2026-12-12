import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { COUPLE_QUIZ, TEAMS, type Team } from '../config'
import { Hetansh, Shrishti } from '../components/Characters'
import { JoinGate } from '../components/JoinGate'
import { TeamScore } from '../components/TeamScore'
import { Btn, Card, Eyebrow, LockedPage, H3 } from '../components/ui'
import { guestToken, type Guest } from '../lib/guest'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'

type Row = { name: string; team: Team; family: string; score: number; total: number }

export default function Quiz() {
  if (!isUnlocked(3)) return <LockedPage emoji="🎯" title="How well do you know us?" when={fmtDate(phaseInfo(3).unlock)} teaser="Ten questions about Shrishti & Hetansh. Every right answer scores for your team." />
  return <JoinGate why="Couple quiz">{g => <QuizGame guest={g} />}</JoinGate>
}

function QuizGame({ guest }: { guest: Guest }) {
  const [i, setI] = useState(-1)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [board, setBoard] = useState<Row[]>([])
  const total = COUPLE_QUIZ.length
  const q = COUPLE_QUIZ[i]
  const loadBoard = () => sb.rpc('quiz_leaderboard').then(({ data }) => setBoard((data ?? []) as Row[]))
  useEffect(() => { loadBoard() }, [])

  function pick(n: number) {
    if (picked !== null) return
    setPicked(n)
    const right = n === q.answer
    if (right) setScore(s => s + 1)
    navigator.vibrate?.(right ? 30 : [40, 40, 40])
    setTimeout(async () => {
      setPicked(null)
      if (i + 1 < total) return setI(i + 1)
      const final = score + (right ? 1 : 0)
      setI(total)
      if (final >= total * 0.7) confetti({ particleCount: 140, spread: 90, colors: ['#b83254', '#c9a227', TEAMS[guest.team].color] })
      await sb.rpc('quiz_submit', { p_token: guestToken(), p_score: final, p_total: total })
      loadBoard()
    }, 1300)
  }

  return (
    <div className="space-y-5 pt-6">
      <AnimatePresence mode="wait">
        {i === -1 && (
          <motion.div key="start" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }}>
            <Card className="night text-center text-cream">
              <div className="mx-auto flex w-48 items-end"><Hetansh pose="wave" className="w-1/2" /><Shrishti pose="wave" flip className="w-1/2" /></div>
              <Eyebrow className="mt-2 text-gold">The couple quiz</Eyebrow>
              <h1 className="mt-1 font-display text-3xl font-bold">How well do you know us?</h1>
              <p className="mt-2 text-sm text-white/75">{total} questions. Each right answer = 10 points for {TEAMS[guest.team].name} {TEAMS[guest.team].emoji}. Your best score counts.</p>
              <Btn variant="gold" className="mt-4 w-full" onClick={() => { setScore(0); setI(0) }}>Start</Btn>
            </Card>
          </motion.div>
        )}
        {q && (
          <motion.div key={`q${i}`} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50, pointerEvents: 'none' }}>
            <div className="mb-3 flex gap-1">{COUPLE_QUIZ.map((_, n) => <div key={n} className={`h-1.5 flex-1 rounded-full ${n <= i ? 'bg-action' : 'bg-line'}`} />)}</div>
            <Card>
              <Eyebrow>Question {i + 1} of {total}, score {score}</Eyebrow>
              <h2 className="mt-2 font-display text-2xl font-bold leading-snug">{q.q}</h2>
              <div className="mt-4 grid gap-2.5">
                {q.options.map((o, n) => {
                  const state = picked === null ? '' : n === q.answer ? 'border-leaf bg-leaf/15' : n === picked ? 'border-lotus bg-lotus/10' : 'opacity-60'
                  return (
                    <motion.button key={o} onClick={() => pick(n)} whileTap={{ scale: 0.97 }}
                      animate={picked === n && n !== q.answer ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                      className={`rounded-2xl border border-line bg-cream px-4 py-3.5 text-left font-semibold ${state}`}>
                      {o} {picked !== null && n === q.answer && '✅'}
                    </motion.button>
                  )
                })}
              </div>
              {picked !== null && q.reveal && <p className="mt-3 text-center font-hand text-xl text-lotus">{q.reveal}</p>}
            </Card>
          </motion.div>
        )}
        {i === total && (
          <motion.div key="end" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <Card className="text-center">
              <p className="font-display text-6xl font-bold text-palm">{score}/{total}</p>
              <p className="mt-1 font-hand text-2xl text-lotus">{score === total ? 'Basically family already 🙌' : score >= 7 ? 'You know us so well!' : score >= 4 ? 'Not bad at all!' : 'Time to hang out with us more 😄'}</p>
              <p className="mt-1 text-sm text-muted">+{score * 10} points for {TEAMS[guest.team].name} (best score counts)</p>
              <Btn variant="ghost" className="mt-4" onClick={() => { setScore(0); setI(0) }}>Play again</Btn>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <TeamScore />

      <Card>
        <H3>Leaderboard</H3>
        <ol className="mt-2 divide-y divide-line">
          {board.map((r, n) => (
            <li key={n} className="flex items-center gap-3 py-2">
              <span className="w-6 text-center font-display text-lg font-bold text-gold-deep">{n < 3 ? ['🥇', '🥈', '🥉'][n] : n + 1}</span>
              <span className="min-w-0 flex-1 truncate text-sm"><b>{r.name}</b> <span className="text-muted">· {r.family}</span></span>
              <span className="text-sm">{TEAMS[r.team].emoji}</span>
              <b className="tabular-nums">{r.score}/{r.total}</b>
            </li>
          ))}
          {!board.length && <li className="py-4 text-center text-sm text-muted">No scores yet. Be first!</li>}
        </ol>
      </Card>
    </div>
  )
}
