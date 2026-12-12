import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { COUPLE, STORY } from '../config'
import { Couple } from './Characters'
import { SceneHetansh, SceneHouses, SceneMontage, SceneShrishti } from './StoryScenes'
import { BrushWipe, Sparkles } from './Decor'
import { AddToCalendar } from './AddToCalendar'

const DEFAULT_MS = 5600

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

export function SaveTheDate({ onEnter }: { onEnter?: () => void }) {
  return (
    <div className="night absolute inset-0 overflow-hidden p-4 text-cream">
      <Sparkles count={18} />
      <div className="relative flex h-full flex-col items-center rounded-[28px] border-2 border-gold/60 px-4 pb-4 pt-6 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-semibold tracking-[.25em] text-gold">WITH LOVE FROM THE SHAHS</motion.p>
        <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4 font-hand text-4xl font-bold text-petal">Save the Date</motion.h2>
        <motion.h1 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, type: 'spring' }}
          className="mt-1 font-display text-5xl font-bold leading-none">
          {COUPLE.bride} <span className="gold-text italic font-normal">&amp;</span><br />{COUPLE.groom}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-2 font-hand text-2xl text-white/80">are getting married!</motion.p>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, type: 'spring' }} className="relative mt-auto w-[78%]">
          <Couple />
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          <p className="font-display text-3xl font-bold tracking-wide text-gold">29 · 05 · 2027</p>
          <p className="text-sm text-white/75">Flag’s Banquet, Evershine · Malad, Mumbai</p>
          <AddToCalendar dark className="mt-3 !py-2.5" />
          {onEnter && (
            <motion.button onClick={onEnter} whileTap={{ scale: 0.95 }} animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-2.5 block w-full rounded-full bg-gold px-6 py-3 text-sm font-extrabold text-peacock shadow-[0_0_30px_rgba(201,162,39,.5)]">
              Open the invite →
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  )
}

const SCENES = { shrishti: SceneShrishti, hetansh: SceneHetansh, houses: SceneHouses, montage: SceneMontage }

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
    const t = setTimeout(() => go(i + 1), STORY[i].ms ?? DEFAULT_MS)
    return () => clearTimeout(t)
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  const Scene = slide.scene === 'date' ? null : SCENES[slide.scene]
  return (
    <div className="fixed inset-0 z-40 flex justify-center bg-peacock pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <div className="relative h-full w-full max-w-[480px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={shown} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {Scene ? <Scene /> : <SaveTheDate onEnter={onDone} />}
            {slide.caption && (
              <div className="absolute inset-x-4 top-14 z-10 rounded-2xl bg-paper/90 px-4 py-3 text-peacock shadow-lg backdrop-blur">
                <Caption text={slide.caption} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <BrushWipe k={wipe} color={['#f7dfdc', '#f2c14e', '#b83254', '#fbf8f3'][wipe % 4]} />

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
                transition={n === i && n !== last ? { duration: (STORY[n].ms ?? DEFAULT_MS) / 1000, ease: 'linear' } : { duration: 0.2 }} />
            </div>
          ))}
        </div>
        {i < last && (
          <button onClick={onDone} className="absolute right-3 top-6 z-30 rounded-full bg-black/30 px-4 py-2 text-sm font-bold text-white backdrop-blur">Skip ›</button>
        )}
      </div>
    </div>
  )
}
