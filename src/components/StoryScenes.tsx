import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Hetansh, Shrishti, type Outfit, type Pose } from './Characters'
import { Sparkles } from './Decor'
import { Bat, BlueRiceBowl, Book, FingerHeart, Laptop, Placard, Puppy, Scarf, VadaPav } from './Props'

// Scenes for the save-the-date story. Captions live in config.ts (STORY).

const pop = (delay = 0.25) => ({
  initial: { scale: 0.6, opacity: 0, y: 30 }, animate: { scale: 1, opacity: 1, y: 0 },
  transition: { type: 'spring' as const, stiffness: 140, damping: 13, delay },
})

/** Character with an optional prop placed at (x%, y%) of its own box, plus optional scarf. */
export function Char({ who, pose = 'idle', outfit = 'casual', flip, prop, at, scarf, className = '' }: {
  who: 'h' | 's'; pose?: Pose; outfit?: Outfit; flip?: boolean; prop?: ReactNode; at?: [number, number]; scarf?: [string, string]; className?: string
}) {
  const C = who === 'h' ? Hetansh : Shrishti
  return (
    <div className={`relative ${className}`}>
      <C pose={pose} outfit={outfit} flip={flip} />
      {scarf && <Scarf a={scarf[0]} b={scarf[1]} className={`absolute left-[30%] top-[44%] w-[40%] ${flip ? '-scale-x-100' : ''}`} />}
      {prop && at && <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>{prop}</div>}
    </div>
  )
}

/** 1 · Meet Shrishti — K-drama, Shinchan (in words only), dogs. */
export function SceneShrishti() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(#fbe3ec_0_66%,#e7b9c8_66%)]">
      {/* sofa */}
      <div className="absolute bottom-[30%] left-[6%] h-[16%] w-[62%] rounded-t-[40px] border-[3px] border-plum bg-[#6a9a8f]" />
      <div className="absolute bottom-[26%] left-[4%] h-[8%] w-[66%] rounded-2xl border-[3px] border-plum bg-[#5b877d]" />
      {/* framed poster of hearts (K-drama night) */}
      <div className="absolute right-[10%] top-[30%] grid h-24 w-20 place-items-center rounded border-4 border-[#b98c5a] bg-paper text-3xl">💗</div>
      {[0, 1, 2, 3].map(i => (
        <motion.span key={i} className="absolute text-xl text-rani" style={{ left: `${20 + i * 16}%`, top: '38%' }}
          animate={{ y: [0, -40], opacity: [0, 1, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}>♥</motion.span>
      ))}
      <motion.div {...pop()} className="absolute bottom-[5%] left-[22%] w-[52%]">
        <Char who="s" pose="heart" prop={<FingerHeart className="w-10" />} at={[82, 27]} />
      </motion.div>
      <motion.div className="absolute bottom-[8%] left-[4%] w-[24%]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: 'spring' }}>
        <Laptop />
      </motion.div>
      <motion.div className="absolute bottom-[4%] w-[30%]" initial={{ right: '-40%' }} animate={{ right: '2%' }} transition={{ delay: 1.6, duration: 1.2, ease: 'easeOut' }}>
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 0.35, repeat: 4, delay: 1.6 }}><Puppy /></motion.div>
      </motion.div>
    </div>
  )
}

/** 2 · Meet Hetansh — books, automation, the white sneakers. */
export function SceneHetansh() {
  const spines = ['#7a1631', '#1f6b45', '#f2a93b', '#3d5a99', '#d42a6b', '#6a9a5b', '#c9a227', '#5a1752']
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(#e9eef7_0_68%,#c9b9a8_68%)]">
      {/* bookshelf */}
      <div className="absolute left-[6%] top-[30%] w-[34%] rounded border-4 border-[#8a5a2b] bg-[#b98c5a] p-1.5">
        {[0, 1, 2].map(r => (
          <div key={r} className="mb-1 flex h-12 items-end gap-0.5 border-b-4 border-[#8a5a2b] last:mb-0">
            {spines.slice(r, r + 6).map((c, i) => <i key={i} className="block w-2.5 rounded-t-sm" style={{ background: c, height: `${70 + ((i * 13 + r * 7) % 30)}%` }} />)}
          </div>
        ))}
      </div>
      {['⚙️', '⚡', '{ }', '🤖'].map((g, i) => (
        <motion.span key={g} className="absolute font-mono text-2xl font-bold text-plum-2" style={{ right: `${8 + (i % 2) * 14}%`, top: `${30 + i * 7}%` }}
          animate={{ y: [0, -10, 0], rotate: g === '⚙️' ? 360 : 0 }} transition={{ duration: g === '⚙️' ? 4 : 2 + i * 0.3, repeat: Infinity, ease: 'linear' }}>{g}</motion.span>
      ))}
      <motion.div {...pop()} className="absolute bottom-[5%] left-[26%] w-[52%]">
        <Char who="h" pose="hold" prop={<Book className="w-20" />} at={[90, 62]} />
        {/* sneakers sparkle */}
        <motion.div className="absolute -bottom-2 left-[30%] h-12 w-[40%]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>
          <Sparkles count={6} color="#c9a227" seed={4} />
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.6 }}
        className="absolute bottom-[9%] right-[4%] rotate-6 rounded-lg bg-paper px-2 py-1 font-hand text-lg font-bold text-maroon shadow">
        gifted by her 👟
      </motion.div>
    </div>
  )
}

/** 3 · A Hufflepuff and a Slytherin — both Pilvai Purebloods. */
export function SceneHouses() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(90deg,#dbe9df_0_50%,#fbefc4_50%)]">
      <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute bottom-0 h-[34%] w-full">
        <path d="M0 80 Q100 20 200 70 T400 60 V200 H0 Z" fill="#8fbf6a" />
        <path d="M0 120 Q120 70 240 115 T400 100 V200 H0 Z" fill="#6a9a5b" />
      </svg>
      <motion.div initial={{ y: -260 }} animate={{ y: 0 }} transition={{ type: 'spring', delay: 0.4, bounce: 0.5 }}
        className="absolute left-1/2 top-[29%] w-24 -translate-x-1/2 overflow-hidden rounded-t-[48px] border-[3px] border-plum bg-white text-center shadow-lg">
        <div className="bg-marigold py-2.5 text-[11px] font-extrabold tracking-wide text-plum">PILVAI</div>
        <div className="py-1.5 font-display text-2xl font-bold text-plum">0<span className="text-xs"> km</span></div>
      </motion.div>
      <motion.div className="absolute bottom-[4%] left-[2%] w-[48%]" initial={{ x: '-110%' }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 70, delay: 0.2 }}>
        <Char who="h" pose="wave" scarf={['#1f6b45', '#c0c6cc']} />
      </motion.div>
      <motion.div className="absolute bottom-[4%] right-[2%] w-[48%]" initial={{ x: '110%' }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 70, delay: 0.2 }}>
        <Char who="s" pose="wave" flip scarf={['#f2c230', '#2a2a2a']} />
      </motion.div>
      <motion.div initial={{ scale: 3, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: -10 }} transition={{ delay: 2.8, type: 'spring', stiffness: 260, damping: 14 }}
        className="absolute left-1/2 top-[48%] -translate-x-1/2 rounded-xl border-4 border-double border-maroon bg-paper/85 px-3 py-1 text-center font-extrabold uppercase leading-tight text-maroon shadow">
        <span className="text-[10px] tracking-[.2em]">Both</span><br /><span className="text-lg">Pilvai Purebloods</span><br /><span className="text-sm">✓ Approved</span>
      </motion.div>
    </div>
  )
}

/** 4 · Montage: food dates, beach sunsets, every Virat century. */
export function SceneMontage() {
  const strip = 'absolute inset-x-0 overflow-hidden border-y-[3px] border-plum'
  const label = 'absolute z-10 rounded-lg bg-paper px-2 py-0.5 font-hand text-xl font-bold text-maroon shadow'
  return (
    <div className="absolute inset-0 overflow-hidden bg-plum">
      {/* food */}
      <motion.div className={`${strip} top-[27%] h-[24%] bg-[#fbe3ec]`} initial={{ x: '-100%' }} animate={{ x: 0 }} transition={{ delay: 0.3, type: 'spring', stiffness: 80 }}>
        {['🍜', '🥟', '🌮', '🍦'].map((e, i) => <span key={e} className="absolute text-2xl" style={{ left: `${44 + i * 12}%`, top: `${10 + (i % 2) * 18}%` }}>{e}</span>)}
        <div className="absolute bottom-0 left-[4%] flex w-[56%] items-end gap-4">
          <Char who="h" pose="hold" prop={<VadaPav className="w-12" />} at={[92, 64]} className="w-1/2" />
          <Char who="s" pose="hold" flip prop={<BlueRiceBowl className="w-12" />} at={[8, 62]} className="w-1/2" />
        </div>
        <span className={`${label} right-3 bottom-2`}>food dates</span>
      </motion.div>
      {/* beach */}
      <motion.div className={`${strip} top-[51%] h-[24%] bg-[linear-gradient(#f7b267,#f4845f_45%,#5a1752_46%,#5a1752_62%,#f3d9a8_62%)]`} initial={{ x: '100%' }} animate={{ x: 0 }} transition={{ delay: 1.9, type: 'spring', stiffness: 80 }}>
        <div className="absolute left-[60%] top-[22%] size-12 rounded-full bg-[#ffd27a]" />
        <div className="absolute bottom-0 right-[20%] flex w-[56%] items-end">
          <Char who="h" pose="love" className="w-1/2" />
          <Char who="s" pose="love" flip className="w-1/2" />
        </div>
        <div className="absolute bottom-1 right-[4%] w-16"><Puppy /></div>
        <span className={`${label} left-3 top-2`}>beach sunsets</span>
      </motion.div>
      {/* cricket */}
      <motion.div className={`${strip} top-[75%] h-[25%] bg-[linear-gradient(#bfe3f2_0_45%,#7fb069_45%)]`} initial={{ x: '-100%' }} animate={{ x: 0 }} transition={{ delay: 3.5, type: 'spring', stiffness: 80 }}>
        <div className="absolute bottom-0 left-[4%] flex w-[56%] items-end gap-3">
          <Char who="h" outfit="cricket" pose="hold" prop={<Bat className="w-5 -rotate-[35deg]" />} at={[94, 50]} className="w-1/2" />
          <Char who="s" outfit="cricket" pose="heart" flip className="w-1/2" />
        </div>
        <div className="absolute right-4 top-3"><Placard text="VIRAT 18 ❤" className="text-lg" /></div>
        <span className={`${label} right-3 bottom-2`}>every Virat century</span>
      </motion.div>
    </div>
  )
}
