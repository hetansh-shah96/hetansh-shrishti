import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { WEDDING_DATE } from '../config'
import monogram from '../assets/monogram.webp'

/** Twinkling doodle stars & hearts, like hand-drawn confetti. */
export function Sparkles({ count = 14, color = '#f2c14e', seed = 1 }: { count?: number; color?: string; seed?: number }) {
  const dots = useMemo(() => Array.from({ length: count }, (_, i) => {
    const r = (n: number) => ((Math.sin(seed * 999 + i * 77.7 + n) + 1) / 2)
    // Keep to the outer 11% on each side so nothing twinkles over text.
    const edge = r(1) * 11
    return { x: i % 2 ? edge : 100 - edge - 4, y: r(2) * 92, s: 8 + r(3) * 12, d: r(4) * 3, kind: i % 3 }
  }), [count, seed])
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <motion.svg key={i} viewBox="0 0 20 20" width={d.s} height={d.s} className="absolute"
          style={{ left: `${d.x}%`, top: `${d.y}%` }}
          animate={{ scale: [0.6, 1.1, 0.6], opacity: [0.25, 0.85, 0.25], rotate: [0, 20, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: d.d }}>
          {d.kind === 0 && <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill={color} />}
          {d.kind === 1 && <path d="M10 17 C2 11 2 5 6 4 C8 3.5 9.5 5 10 6 C10.5 5 12 3.5 14 4 C18 5 18 11 10 17 Z" fill="none" stroke={color} strokeWidth={1.8} />}
          {d.kind === 2 && <circle cx={10} cy={10} r={3} fill={color} />}
        </motion.svg>
      ))}
    </div>
  )
}

/** Falling marigold / rose petals. */
export function Petals({ count = 16 }: { count?: number }) {
  const petals = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: (i * 61) % 100, delay: (i * 0.53) % 6, dur: 7 + (i % 5), dx: (i % 2 ? 1 : -1) * (20 + (i % 4) * 15),
    color: ['#f2a93b', '#f2c14e', '#b83254', '#f08a9b'][i % 4], size: 10 + (i % 3) * 4,
  })), [count])
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <motion.div key={i} className="absolute -top-6 rounded-[60%_0_60%_0]"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.7, background: p.color }}
          animate={{ y: ['0vh', '110vh'], x: [0, p.dx, 0], rotate: [0, 360] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'linear' }} />
      ))}
    </div>
  )
}

/** Paint-brush strokes that sweep across the screen (scene transition). Re-plays when `k` changes. */
export function BrushWipe({ k, color = '#f7dfdc' }: { k: number; color?: string }) {
  const strokes = [
    'M-60 120 C120 40 260 220 480 90',
    'M-60 300 C140 220 240 420 480 260',
    'M-60 480 C120 400 300 600 480 440',
    'M-60 660 C140 580 260 780 480 620',
    'M-60 840 C120 760 300 940 480 800',
  ]
  return (
    <AnimatePresence>
      {k > 0 && (
        <motion.svg key={k} viewBox="0 0 420 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-30 h-full w-full"
          initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0] }} transition={{ duration: 1.3, times: [0, 0.6, 1] }}>
          {strokes.map((d, i) => (
            <motion.path key={i} d={d} stroke={color} strokeWidth={230} strokeLinecap="round" fill="none"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: i * 0.06, ease: 'easeIn' }} />
          ))}
        </motion.svg>
      )}
    </AnimatePresence>
  )
}

/** Wax seal with the couple's monogram. */
export function WaxSeal({ size = 96 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <defs>
        <radialGradient id="wax" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#d65a76" />
          <stop offset="70%" stopColor="#a12a48" />
          <stop offset="100%" stopColor="#6b1730" />
        </radialGradient>
      </defs>
      <path d="M50 3 C62 6 66 2 74 9 C82 15 90 16 92 28 C95 38 99 44 96 56 C93 68 96 74 86 83 C77 91 70 96 56 96 C44 97 36 99 25 91 C14 84 8 80 5 66 C2 54 1 48 5 36 C9 24 12 16 24 10 C34 4 40 1 50 3 Z" fill="url(#wax)" />
      <circle cx={50} cy={50} r={30} fill="none" stroke="#f6c3d6" strokeOpacity={0.5} strokeWidth={1.5} />
      <image href={monogram} x={27} y={28} width={46} height={44} />
    </svg>
  )
}

export function useCountdown(target = WEDDING_DATE) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const ms = Math.max(0, new Date(target).getTime() - now)
  return { days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5) % 24, mins: Math.floor(ms / 6e4) % 60, secs: Math.floor(ms / 1e3) % 60 }
}

export function Countdown({ dark = false }: { dark?: boolean }) {
  const c = useCountdown()
  const cells: [number, string][] = [[c.days, 'days'], [c.hours, 'hrs'], [c.mins, 'mins'], [c.secs, 'secs']]
  return (
    <div className="grid grid-cols-4 gap-2" role="timer" aria-label={`${c.days} days to go`}>
      {cells.map(([v, l]) => (
        <div key={l} className={`rounded-2xl border py-2.5 text-center ${dark ? 'border-white/15 bg-white/5' : 'border-line bg-paper shadow-[0_10px_24px_-18px_rgba(18,56,47,.6)]'}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b key={v} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }}
              className={`block font-display text-3xl tabular-nums ${dark ? 'text-gold' : 'text-palm'}`}>{v}</motion.b>
          </AnimatePresence>
          <span className={`text-xs font-semibold ${dark ? 'text-white/60' : 'text-muted'}`}>{l}</span>
        </div>
      ))}
    </div>
  )
}

export function Toast({ msg }: { msg: string | null }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.div initial={{ y: 30, opacity: 0, x: '-50%' }} animate={{ y: 0, opacity: 1, x: '-50%' }} exit={{ y: 30, opacity: 0, x: '-50%' }}
          className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] left-1/2 z-50 max-w-[90vw] rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-xl" role="status">
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
