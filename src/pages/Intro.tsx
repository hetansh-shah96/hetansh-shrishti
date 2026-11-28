import { motion } from 'motion/react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COUPLE } from '../config'
import { Sparkles, WaxSeal } from '../components/Decor'
import { StoryPlayer } from '../components/Story'

export const INTRO_KEY = 'hs-seen-intro'

/** Envelope → story → save the date → app. */
export default function Intro({ next = '/home' }: { next?: string }) {
  const nav = useNavigate()
  const [stage, setStage] = useState<'envelope' | 'opening' | 'story'>('envelope')
  const done = () => { localStorage.setItem(INTRO_KEY, '1'); nav(next) }

  if (stage === 'story') return <StoryPlayer onDone={done} />

  const open = () => { if (stage !== 'envelope') return; navigator.vibrate?.(30); setStage('opening'); setTimeout(() => setStage('story'), 1500) }
  return (
    <div className="night fixed inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center text-cream">
      <Sparkles count={22} />
      <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-[11px] font-bold uppercase tracking-[.3em] text-gold">You’ve got mail</motion.p>
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-2 font-display text-3xl">
        From the <span className="italic text-gold">Shahs</span>, with love
      </motion.h1>

      {/* envelope */}
      <motion.div className="relative mt-10 aspect-[3/2] w-[86%] max-w-sm [perspective:900px]"
        initial={{ y: 40, opacity: 0, rotate: -3 }} animate={stage === 'opening' ? { y: 90, opacity: 1, rotate: 0 } : { y: [0, -8, 0], opacity: 1, rotate: [-2, 2, -2] }}
        transition={stage === 'opening' ? { duration: 0.8, delay: 0.5 } : { duration: 4, repeat: Infinity, ease: 'easeInOut', opacity: { duration: 0.6 } }}>
        {/* letter peeking out */}
        <motion.div className="absolute inset-x-[6%] top-[6%] h-[90%] rounded-lg bg-paper p-3 text-plum shadow"
          animate={stage === 'opening' ? { y: '-75%' } : { y: 0 }} transition={{ delay: 0.45, duration: 0.7, ease: 'easeOut' }}>
          <p className="font-hand text-xl text-rani">Save the date</p>
          <p className="font-display text-lg font-bold">{COUPLE.groom} &amp; {COUPLE.bride}</p>
        </motion.div>
        <div className="absolute inset-0 rounded-xl bg-[#f2d4c7] shadow-2xl" style={{ clipPath: 'polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)' }} />
        <div className="absolute inset-0 rounded-xl bg-[#ead0c2]" style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }} />
        <motion.div className="absolute inset-x-0 top-0 h-[58%] origin-top bg-[#e3c0b0] [backface-visibility:hidden]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          animate={stage === 'opening' ? { rotateX: 180 } : { rotateX: 0 }} transition={{ duration: 0.5 }} />
        <motion.button onClick={open} aria-label="Open the envelope"
          className="absolute left-1/2 top-[44%] z-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }}
          animate={stage === 'opening' ? { scale: 0, rotate: 90, opacity: 0 } : { scale: [1, 1.06, 1] }}
          transition={stage === 'opening' ? { duration: 0.3 } : { duration: 1.6, repeat: Infinity }}>
          <WaxSeal size={88} />
        </motion.button>
      </motion.div>

      <motion.p className="mt-12 font-hand text-2xl text-blush" animate={{ opacity: stage === 'envelope' ? [0.5, 1, 0.5] : 0 }} transition={{ duration: 2, repeat: Infinity }}>
        tap the seal to open ✨
      </motion.p>
      <button onClick={done} className="absolute bottom-6 text-xs font-semibold text-white/50 underline underline-offset-4">Skip to the details</button>
    </div>
  )
}
