import confetti from 'canvas-confetti'
import { motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { BINGO_MOMENTS, TEAMS } from '../config'
import { JoinGate } from '../components/JoinGate'
import { TeamScore } from '../components/TeamScore'
import { Card, ComesAlive, H2, LockedPage, useToast } from '../components/ui'
import { guestToken, type Guest } from '../lib/guest'
import { dayOfOpen, fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'

const N = 4, FREE = 5 // free square position
const LINES = [
  ...Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => r * N + c)),
  ...Array.from({ length: N }, (_, c) => Array.from({ length: N }, (_, r) => r * N + c)),
  Array.from({ length: N }, (_, i) => i * N + i), Array.from({ length: N }, (_, i) => i * N + (N - 1 - i)),
]

/** Deterministic shuffle so each guest keeps the same card on every visit. */
function cardFor(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296
  const pool = [...BINGO_MOMENTS]
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]] }
  const cells = pool.slice(0, N * N - 1)
  cells.splice(FREE, 0, 'FREE: Pilvai Pureblood ✨')
  return cells
}

export default function Bingo() {
  if (!dayOfOpen()) return <ComesAlive icon="grid" title="Wedding bingo" teaser="Your own card of wedding moments. Tap them as they happen; every line scores for your team." />
  if (!isUnlocked(4)) return <LockedPage emoji="🎲" title="Wedding bingo" when={fmtDate(phaseInfo(4).unlock)} teaser="Your own card of wedding moments. Tap them as they happen; every line scores for your team." />
  return <JoinGate why="Wedding bingo">{g => <Board guest={g} />}</JoinGate>
}

function Board({ guest }: { guest: Guest }) {
  const toast = useToast()
  const cells = useMemo(() => cardFor(guest.id), [guest.id])
  const KEY = 'hs-bingo-' + guest.id
  const [marked, setMarked] = useState<Set<number>>(() => { try { return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]')) } catch { return new Set() } })
  const all = new Set([...marked, FREE])
  const done = LINES.filter(l => l.every(i => all.has(i)))
  const winning = new Set(done.flat())

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify([...marked]))
    sb.rpc('bingo_submit', { p_token: guestToken(), p_lines: done.length }).then(() => {})
  }, [marked]) // eslint-disable-line react-hooks/exhaustive-deps

  function tap(i: number) {
    if (i === FREE) return
    const next = new Set(marked)
    next.has(i) ? next.delete(i) : next.add(i)
    const before = done.length
    const after = LINES.filter(l => l.every(x => next.has(x) || x === FREE)).length
    setMarked(next); navigator.vibrate?.(12)
    if (after > before) {
      confetti({ particleCount: 120, spread: 90, colors: [TEAMS[guest.team].color, '#c9a227', '#d42a6b'] })
      toast(`BINGO! +15 for ${TEAMS[guest.team].name} ${TEAMS[guest.team].emoji}`)
    }
  }

  return (
    <div className="space-y-5 pt-6">
      <div><H2>Wedding bingo</H2>
        <p className="mt-1 text-sm text-muted">Your own card. Complete a row, column or diagonal for +15 team points. {done.length} line{done.length === 1 ? '' : 's'} so far.</p></div>
      <div className="grid grid-cols-4 gap-1.5">
        {cells.map((c, i) => {
          const on = all.has(i), win = winning.has(i)
          return (
            <motion.button key={i} onClick={() => tap(i)} whileTap={{ scale: 0.92 }} animate={on ? { scale: [1, 1.08, 1] } : {}}
              className={`relative flex aspect-square items-center justify-center rounded-xl border p-1 text-center text-xs font-semibold leading-tight transition-colors
                ${win ? 'border-gold bg-gold text-plum' : on ? 'border-rani bg-rani text-white' : 'border-line bg-paper text-ink-soft'}`}>
              {c}
              {on && i !== FREE && <span className="absolute right-1 top-0.5 text-xs">✓</span>}
            </motion.button>
          )
        })}
      </div>
      <Card className="!p-3 text-center text-xs text-muted">Honour system: only tap what you actually saw 😄 Marks are saved on this phone.</Card>
      <TeamScore />
    </div>
  )
}
