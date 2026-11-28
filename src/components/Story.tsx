import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { COUPLE, STORY } from '../config'
import { Couple, Hetansh, Shrishti, FloatingHearts } from './Characters'
import { BrushWipe, Sparkles } from './Decor'

const SCENE_MS = 5200

function Caption({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <motion.p key={text} className="mx-auto max-w-[19rem] text-center font-hand text-[1.7rem] font-bold leading-tight"
      initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.06, delayChildren: 0.5 } } }}>
      {words.map((w, i) => (
        <motion.span key={i} className="inline-block whitespace-pre"
          variants={{ h: { opacity: 0, y: 8, filter: 'blur(4px)' }, s: { opacity: 1, y: 0, filter: 'blur(0px)' } }}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.p>
  )
}

const pop = { initial: { scale: 0.6, opacity: 0, y: 30 }, animate: { scale: 1, opacity: 1, y: 0 }, transition: { type: 'spring' as const, stiffness: 140, damping: 13, delay: 0.25 } }

function SceneHim() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(#f6ecdc_0_68%,#d9b98f_68%)]">
      <div className="absolute left-[8%] top-[20%] h-28 w-24 rounded-t-full border-4 border-[#b98c5a] bg-[#cfe6f2]" />
      {['⚙️', '🤖', '{ }', '⚡', '</>'].map((g, i) => (
        <motion.span key={i} className="absolute font-mono text-2xl font-bold text-plum-2"
          style={{ left: `${50 + (i % 3) * 14}%`, top: `${18 + i * 7}%` }}
          animate={{ y: [0, -10, 0], rotate: g === '⚙️' ? 360 : 0 }} transition={{ duration: g === '⚙️' ? 4 : 2 + i * 0.3, repeat: Infinity, ease: 'linear' }}>{g}</motion.span>
      ))}
      <motion.div {...pop} className="absolute bottom-[6%] left-1/2 w-[62%] -translate-x-1/2">
        <Hetansh pose="wave" outfit="casual" />
        <div className="absolute bottom-[24%] right-[-8%] h-12 w-16 rounded-md border-[3px] border-plum bg-[#2b2b3a]">
          <motion.div className="m-1.5 h-1 rounded bg-leaf" animate={{ width: ['10%', '80%', '10%'] }} transition={{ duration: 2, repeat: Infinity }} />
          <motion.div className="m-1.5 h-1 rounded bg-marigold" animate={{ width: ['60%', '20%', '60%'] }} transition={{ duration: 1.6, repeat: Infinity }} />
        </div>
      </motion.div>
    </div>
  )
}

function SceneHer() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(#fbe3ec_0_70%,#e7b9c8_70%)]">
      <div className="absolute left-[10%] top-[18%] flex h-32 items-end gap-2">
        {[40, 65, 50, 90, 120].map((h, i) => (
          <motion.div key={i} className="w-5 rounded-t-md bg-maroon/80" initial={{ height: 0 }} animate={{ height: h }} transition={{ delay: 0.4 + i * 0.15, type: 'spring' }} />
        ))}
        <motion.svg viewBox="0 0 120 120" className="absolute bottom-0 left-0 h-32 w-36">
          <motion.path d="M5 100 L30 80 L55 88 L80 45 L110 10" stroke="#c9a227" strokeWidth={4} fill="none" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1 }} />
        </motion.svg>
      </div>
      {[0, 1, 2, 3].map(i => (
        <motion.div key={i} className="absolute grid size-9 place-items-center rounded-full border-2 border-gold-deep bg-gold font-bold text-plum"
          style={{ right: `${8 + i * 9}%`, top: `${14 + (i % 2) * 10}%` }}
          animate={{ y: [0, -14, 0], rotateY: [0, 180, 360] }} transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.3 }}>₹</motion.div>
      ))}
      <motion.div {...pop} className="absolute bottom-[6%] left-1/2 w-[62%] -translate-x-1/2">
        <Shrishti pose="wave" outfit="casual" />
      </motion.div>
    </div>
  )
}

function ScenePilvai() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(#bfe3f2,#f6ecdc_60%)]">
      <motion.div className="absolute right-[12%] top-[10%] size-16 rounded-full bg-marigold shadow-[0_0_60px_#f2c14e]" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity }} />
      <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute bottom-0 h-[45%] w-full">
        <path d="M0 80 Q100 20 200 70 T400 60 V200 H0 Z" fill="#8fbf6a" />
        <path d="M0 120 Q120 70 240 115 T400 100 V200 H0 Z" fill="#6a9a5b" />
      </svg>
      {/* Indian highway milestone */}
      <motion.div initial={{ y: -200 }} animate={{ y: 0 }} transition={{ type: 'spring', delay: 0.3, bounce: 0.5 }}
        className="absolute left-[8%] top-[30%] w-24 overflow-hidden rounded-t-[48px] border-[3px] border-plum bg-white text-center shadow-lg">
        <div className="bg-marigold py-3 text-[11px] font-extrabold tracking-wide text-plum">PILVAI</div>
        <div className="py-2 font-display text-2xl font-bold text-plum">0<span className="text-xs"> km</span></div>
      </motion.div>
      <motion.div className="absolute bottom-[4%] left-1/2 flex w-[80%] -translate-x-1/2 items-end" {...pop}>
        <Hetansh pose="wave" outfit="casual" className="w-1/2" />
        <Shrishti pose="wave" outfit="casual" className="w-1/2" flip />
      </motion.div>
      <motion.div initial={{ scale: 3, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ delay: 2.4, type: 'spring', stiffness: 260, damping: 14 }}
        className="absolute right-[6%] top-[30%] rounded-xl border-4 border-double border-maroon px-3 py-1 text-center font-extrabold uppercase leading-tight text-maroon">
        <span className="text-[10px] tracking-[.2em]">Certified</span><br /><span className="text-lg">Pilvai<br />Pureblood</span><br /><span className="text-xs">× 2 ✓</span>
      </motion.div>
    </div>
  )
}

function SceneSea() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(#f7b267_0%,#f4845f_35%,#c94f7c_60%,#3b0f3a_100%)]">
      <motion.div className="absolute left-1/2 top-[40%] size-28 -translate-x-1/2 rounded-full bg-[#ffd27a]" initial={{ y: -60 }} animate={{ y: 10 }} transition={{ duration: 5 }} />
      {/* Sea Link silhouette */}
      <svg viewBox="0 0 400 100" className="absolute left-0 top-[44%] w-full opacity-60">
        <path d="M0 80 H400" stroke="#2a0a2a" strokeWidth={4} />
        {[110, 280].map(x => (
          <g key={x} stroke="#2a0a2a" strokeWidth={1.4}>
            <path d={`M${x} 80 V10`} strokeWidth={5} />
            {[-70, -50, -30, 30, 50, 70].map(d => <path key={d} d={`M${x} 14 L${x + d} 80`} />)}
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(#5a1752,#2a0a2a)]" />
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="absolute h-1 rounded-full bg-[#ffd27a]/40" style={{ left: `${20 + i * 22}%`, top: `${58 + i * 8}%`, width: 50 }}
          animate={{ x: [-10, 10, -10] }} transition={{ duration: 3 + i, repeat: Infinity }} />
      ))}
      <motion.div className="absolute bottom-[12%] left-[6%] w-[88%]" initial={{ x: '-120%' }} animate={{ x: 0, rotate: [0, -2, 2, 0] }}
        transition={{ x: { duration: 2.2, ease: 'easeOut' }, rotate: { duration: 3, repeat: Infinity } }}>
        <svg viewBox="0 0 300 260" className="w-full">
          <path d="M150 10 V170" stroke="#3b0f3a" strokeWidth={5} />
          <path d="M156 18 Q240 90 250 160 L156 160 Z" fill="#fffdf9" stroke="#3b0f3a" strokeWidth={3} />
          <path d="M144 40 Q90 110 80 160 L144 160 Z" fill="#f3d6de" stroke="#3b0f3a" strokeWidth={3} />
          <path d="M30 175 H270 L240 225 H60 Z" fill="#fffdf9" stroke="#3b0f3a" strokeWidth={3} />
          <path d="M45 195 H255" stroke="#d42a6b" strokeWidth={5} />
        </svg>
        <div className="absolute bottom-[30%] left-[8%] flex w-[62%] items-end">
          <Hetansh outfit="casual" pose="love" className="w-1/2" />
          <Shrishti outfit="casual" pose="love" className="w-1/2" flip />
        </div>
        <FloatingHearts count={4} />
      </motion.div>
    </div>
  )
}

export function SaveTheDate({ onEnter }: { onEnter?: () => void }) {
  return (
    <div className="night absolute inset-0 overflow-hidden p-4 text-cream">
      <Sparkles count={18} />
      <div className="relative flex h-full flex-col items-center rounded-[28px] border-2 border-gold/60 px-4 pb-4 pt-6 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-semibold tracking-[.25em] text-gold">|| {COUPLE.invocation.toUpperCase()} ||</motion.p>
        <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4 font-hand text-4xl font-bold text-blush">Save the Date</motion.h2>
        <motion.h1 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, type: 'spring' }}
          className="mt-1 font-display text-5xl font-bold leading-none">
          {COUPLE.groom} <span className="gold-text italic font-normal">&amp;</span><br />{COUPLE.bride}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-2 font-hand text-2xl text-white/80">are getting married!</motion.p>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, type: 'spring' }} className="relative mt-auto w-[78%]">
          <Couple />
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          <p className="font-display text-3xl font-bold tracking-wide text-gold">29 · 05 · 2027</p>
          <p className="text-sm text-white/75">Flag’s Banquet, Evershine · Malad, Mumbai</p>
          {onEnter && (
            <motion.button onClick={onEnter} whileTap={{ scale: 0.95 }} animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-4 rounded-full bg-gold px-6 py-3 text-sm font-extrabold text-plum shadow-[0_0_30px_rgba(201,162,39,.5)]">
              Open the invite →
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  )
}

const SCENES = { him: SceneHim, her: SceneHer, pilvai: ScenePilvai, sea: SceneSea }

/** Instagram-stories style player: tap right = next, left = back, auto-advances. */
export function StoryPlayer({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0)
  const [wipe, setWipe] = useState(0)
  const [shown, setShown] = useState(0)
  const last = STORY.length - 1
  const slide = STORY[shown]

  const go = (n: number) => {
    if (n < 0 || n > last || n === i) return
    setI(n); setWipe(w => w + 1)
    setTimeout(() => setShown(n), 420) // swap behind the brush strokes
  }
  useEffect(() => {
    if (i === last) return
    const t = setTimeout(() => go(i + 1), SCENE_MS)
    return () => clearTimeout(t)
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  const Scene = slide.scene === 'date' ? null : SCENES[slide.scene]
  return (
    <div className="fixed inset-0 z-40 flex justify-center bg-plum">
      <div className="relative h-full w-full max-w-[480px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={shown} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {Scene ? <Scene /> : <SaveTheDate onEnter={onDone} />}
            {slide.caption && (
              <div className="absolute inset-x-4 top-14 z-10 rounded-2xl bg-paper/90 px-4 py-3 text-plum shadow-lg backdrop-blur">
                <Caption text={slide.caption} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <BrushWipe k={wipe} color={['#f3d6de', '#f2c14e', '#d42a6b', '#fbf6ee'][wipe % 4]} />

        {/* tap zones (not on the last slide, which has its own button) */}
        {i < last && <>
          <button aria-label="Previous" className="absolute inset-y-0 left-0 z-20 w-1/3" onClick={() => go(i - 1)} />
          <button aria-label="Next" className="absolute inset-y-0 right-0 z-20 w-2/3" onClick={() => go(i + 1)} />
        </>}
        <div className="absolute inset-x-3 top-3 z-30 flex gap-1.5">
          {STORY.map((_, n) => (
            <div key={n} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
              <motion.div className="h-full bg-white" initial={false}
                animate={{ width: n < i ? '100%' : n === i ? (n === last ? '100%' : ['0%', '100%']) : '0%' }}
                transition={n === i && n !== last ? { duration: SCENE_MS / 1000, ease: 'linear' } : { duration: 0.2 }} />
            </div>
          ))}
        </div>
        {i < last && (
          <button onClick={onDone} className="absolute right-3 top-6 z-30 rounded-full bg-black/30 px-3 py-1 text-xs font-bold text-white backdrop-blur">Skip ›</button>
        )}
      </div>
    </div>
  )
}
