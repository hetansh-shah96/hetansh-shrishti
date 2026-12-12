import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COUPLE } from '../config'
import crest from '../assets/crest.webp'
import ginkgo from '../assets/ginkgo.webp'
import { Sparkles, WaxSeal } from '../components/Decor'
import { StoryPlayer } from '../components/Story'
import { AddToCalendar } from '../components/AddToCalendar'

export const INTRO_KEY = 'hs-seen-intro'

/** Gold scroll rod with turned finials. */
function Rod() {
  return (
    <div className="relative z-10 mx-auto h-5 w-[92%]">
      <div className="absolute inset-x-3 inset-y-0 rounded-full bg-[linear-gradient(#f6e29a,#c9a227_45%,#80600f)] shadow-[0_6px_14px_-4px_rgba(0,0,0,.5)]" />
      {[0, 1].map(s => (
        <div key={s} className={`absolute top-1/2 size-7 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f6e29a,#c9a227_55%,#6e5418)] shadow ${s ? 'right-0' : 'left-0'}`} />
      ))}
    </div>
  )
}

/** Rolled scroll → unrolls to the Save the Date → story → app. */
export default function Intro({ next = '/home' }: { next?: string }) {
  const nav = useNavigate()
  const [stage, setStage] = useState<'rolled' | 'open' | 'story'>('rolled')
  const done = () => { localStorage.setItem(INTRO_KEY, '1'); nav(next) }

  if (stage === 'story') return <StoryPlayer onDone={done} />

  const unroll = () => { if (stage !== 'rolled') return; navigator.vibrate?.([20, 30, 20]); setStage('open') }
  const open = stage === 'open'
  const line = (delay: number) => ({ initial: { opacity: 0, y: 10, filter: 'blur(4px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { delay, duration: 0.6 } })

  return (
    <div className="night fixed inset-0 flex flex-col items-center justify-center overflow-hidden px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-center text-cream">
      <Sparkles count={22} />
      <img src={ginkgo} alt="" className="pointer-events-none absolute -bottom-3 -left-4 w-64 opacity-80" />
      <AnimatePresence>
        {!open && (
          <motion.div key="hdr" exit={{ opacity: 0, y: -20 }}>
            <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-[11px] font-bold uppercase tracking-[.3em] text-gold">A royal invitation</motion.p>
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-2 font-display text-3xl">
              From the <span className="italic text-gold">Shahs</span>, with love
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* the scroll */}
      <motion.div className="relative w-full max-w-sm" style={{ marginTop: open ? 0 : 40 }}
        animate={open ? { y: 0, rotate: 0 } : { y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={open ? { type: 'spring', stiffness: 80, damping: 16 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <Rod />
        {/* parchment: grows from a sliver to full height */}
        <motion.div className="on-paper relative mx-auto w-[84%] overflow-hidden bg-[linear-gradient(90deg,#efe6d3,#fbf8f3_12%,#fffefb_50%,#fbf8f3_88%,#efe6d3)] text-peacock shadow-[inset_0_10px_14px_-10px_rgba(0,0,0,.35),inset_0_-10px_14px_-10px_rgba(0,0,0,.35)]"
          initial={{ height: 34 }} animate={{ height: open ? 'min(80vh, 600px)' : 34 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: open ? 0.35 : 0 }}>
          <div className="absolute inset-2 rounded-sm border-2 border-double border-gold/70" />
          {open && (
            <div className="relative flex h-full flex-col items-center px-5 pb-5 pt-6">
              <motion.img {...line(1.2)} src={crest} alt="SH, with love from the Shahs" width={752} height={612} className="h-[clamp(56px,calc(30vh-132px),130px)] w-auto" />
              <motion.p {...line(1.45)} className="mt-1 font-hand text-3xl text-lotus">Save the Date</motion.p>
              <motion.h2 {...line(1.7)} className="mt-1 font-display text-[2.6rem] font-bold leading-[0.95]">
                {COUPLE.bride}<br /><span className="gold-text italic font-normal">&amp;</span> {COUPLE.groom}
              </motion.h2>
              <motion.p {...line(2)} className="mt-2 font-hand text-2xl text-ink-soft">are getting married!</motion.p>
              <motion.div {...line(2.25)} className="my-3 h-px w-16 bg-gold" />
              <motion.p {...line(2.4)} className="font-display text-3xl font-bold tracking-wide text-palm">29 · 05 · 2027</motion.p>
              <motion.p {...line(2.55)} className="text-sm text-muted">Flag’s Banquet, Evershine · Malad, Mumbai</motion.p>
              <motion.div {...line(2.8)} className="mt-auto w-full space-y-2">
                <AddToCalendar className="w-full !py-2.5" />
                <motion.button onClick={() => setStage('story')} whileTap={{ scale: 0.95 }} animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 1.8, repeat: Infinity, delay: 3.2 }}
                  className="w-full rounded-full bg-action px-6 py-3 text-sm font-extrabold text-on-action shadow-[0_10px_24px_-10px_rgba(18,56,47,.7)]">
                  Watch our story ✨
                </motion.button>
                <button onClick={done} className="px-4 py-2.5 text-xs font-semibold text-muted underline underline-offset-4">Skip to the details</button>
              </motion.div>
            </div>
          )}
        </motion.div>
        <Rod />

        {/* ribbon + seal holding it closed */}
        <AnimatePresence>
          {!open && (
            <motion.div key="seal" className="absolute inset-x-0 top-1/2 z-20 -translate-y-1/2" exit={{ opacity: 0 }}>
              <motion.div className="absolute inset-x-[10%] top-1/2 h-3 -translate-y-1/2 bg-lotus shadow" exit={{ scaleX: 0 }} transition={{ duration: 0.3 }} />
              <motion.button onClick={unroll} aria-label="Break the seal and unroll the invitation"
                className="relative mx-auto block rounded-full" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}
                animate={{ scale: [1, 1.06, 1] }} exit={{ y: 160, rotate: 200, opacity: 0, transition: { duration: 0.7, ease: 'easeIn' } }}
                transition={{ duration: 1.6, repeat: Infinity }}>
                <WaxSeal size={84} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {!open && (
          <motion.div key="hint" exit={{ opacity: 0 }}>
            <motion.p className="mt-14 font-hand text-2xl text-petal" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}>
              tap the seal to unroll ✨
            </motion.p>
            <button onClick={done} className="mt-6 px-4 py-3 text-sm font-semibold text-white/60 underline underline-offset-4">Skip to the details</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
