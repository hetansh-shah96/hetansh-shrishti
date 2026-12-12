import { motion } from 'motion/react'

// Small illustrated props in the same style as the characters (plum outlines, flat fills).
const OUT = '#3b0f3a'

export function Puppy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-label="Puppy">
      <motion.path d="M96 52 Q114 36 110 24" stroke={OUT} strokeWidth={6} strokeLinecap="round" fill="none"
        style={{ originX: 0, originY: 1 }} animate={{ rotate: [-12, 14, -12] }} transition={{ duration: 0.4, repeat: Infinity }} />
      <path d="M96 52 Q114 36 110 24" stroke="#e8c48f" strokeWidth={3.4} strokeLinecap="round" fill="none" />
      <ellipse cx={70} cy={64} rx={30} ry={20} fill="#e8c48f" stroke={OUT} strokeWidth={2.6} />
      {[50, 62, 80, 90].map(x => <rect key={x} x={x - 4} y={74} width={9} height={18} rx={4} fill="#e8c48f" stroke={OUT} strokeWidth={2.4} />)}
      <circle cx={36} cy={44} r={22} fill="#e8c48f" stroke={OUT} strokeWidth={2.6} />
      <path d="M18 30 Q8 50 20 58 Q26 46 24 34 Z" fill="#b98c5a" stroke={OUT} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M50 26 Q62 42 54 54 Q46 44 46 32 Z" fill="#b98c5a" stroke={OUT} strokeWidth={2.4} strokeLinejoin="round" />
      <circle cx={30} cy={42} r={3.6} fill={OUT} /><circle cx={42} cy={42} r={3.6} fill={OUT} />
      <circle cx={31} cy={41} r={1.2} fill="#fff" /><circle cx={43} cy={41} r={1.2} fill="#fff" />
      <ellipse cx={36} cy={51} rx={4} ry={3} fill={OUT} />
      <path d="M33 56 Q36 64 39 56" fill="#f08a9b" stroke={OUT} strokeWidth={1.6} />
      <path d="M52 60 Q60 66 68 60" stroke="#d42a6b" strokeWidth={4} fill="none" />
    </svg>
  )
}

export function Book({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 44" className={className} aria-label="Book">
      <path d="M30 8 Q18 2 4 6 V38 Q18 34 30 40 Q42 34 56 38 V6 Q42 2 30 8 Z" fill="#fffdf9" stroke={OUT} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M30 8 V40" stroke={OUT} strokeWidth={2} />
      <path d="M2 8 V42 Q16 36 30 42 Q44 36 58 42 V8" fill="none" stroke="#7a1631" strokeWidth={3} />
      {[14, 20, 26].map(y => <g key={y} stroke="#c9b9a8" strokeWidth={1.6}><path d={`M9 ${y} H25`} /><path d={`M35 ${y} H51`} /></g>)}
    </svg>
  )
}

export function RamenBowl({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 60" className={className} aria-label="Bowl of ramen">
      {[22, 34, 46].map((x, i) => (
        <motion.path key={x} d={`M${x} 20 q-5 -7 0 -14`} stroke="#c9b9a8" strokeWidth={2} fill="none" strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], y: [0, -4, -8] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }} />
      ))}
      <path d="M48 0 L30 30 M56 2 L36 30" stroke="#b98c5a" strokeWidth={3} strokeLinecap="round" />
      <path d="M6 26 H64 Q62 54 35 56 Q8 54 6 26 Z" fill="#d42a6b" stroke={OUT} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M10 26 Q22 18 35 24 Q48 18 60 26" fill="#f2c14e" stroke={OUT} strokeWidth={1.8} />
      <circle cx={24} cy={23} r={4.5} fill="#fffdf9" stroke={OUT} strokeWidth={1.4} /><circle cx={24} cy={23} r={2} fill="#f2a93b" />
      <path d="M12 38 H58" stroke="#f3d6de" strokeWidth={2} strokeDasharray="4 4" />
    </svg>
  )
}

export function Pizza({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 60" className={className} aria-label="Slice of pizza">
      <path d="M8 10 Q35 -2 62 10 L35 56 Z" fill="#f6c76a" stroke="#3b0f3a" strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M8 10 Q35 -2 62 10 L58 17 Q35 6 12 17 Z" fill="#d9903a" stroke="#3b0f3a" strokeWidth={2} strokeLinejoin="round" />
      {[[26, 24], [42, 23], [34, 36], [30, 46]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={4.2} fill="#c0392b" stroke="#3b0f3a" strokeWidth={1.2} />)}
      {[[37, 30], [24, 33], [44, 30]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y} l3 -2 l1 3 Z`} fill="#4f8a3f" />)}
    </svg>
  )
}

export function Laptop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 56" className={className} aria-label="Laptop playing a K-drama">
      <rect x={8} y={2} width={64} height={42} rx={4} fill="#2b2b3a" stroke={OUT} strokeWidth={2.4} />
      <rect x={13} y={7} width={54} height={32} rx={2} fill="#f3d6de" />
      <circle cx={33} cy={22} r={6} fill="#e6b08e" /><circle cx={47} cy={22} r={6} fill="#d9a07a" />
      <motion.path d="M40 15 c-3 -4 -8 0 0 6 c8 -6 3 -10 0 -6 Z" fill="#d42a6b" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }} style={{ originX: 0.5, originY: 0.5 }} />
      <rect x={20} y={33} width={40} height={3} rx={1.5} fill="#7a1631" opacity={0.6} />
      <path d="M0 46 H80 L74 54 H6 Z" fill="#c9b9a8" stroke={OUT} strokeWidth={2.2} strokeLinejoin="round" />
    </svg>
  )
}

/** Korean finger heart ✌️💗 */
export function FingerHeart({ className = '' }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 30 30" className={className} animate={{ scale: [0.9, 1.15, 0.9], rotate: [-6, 6, -6] }} transition={{ duration: 1.4, repeat: Infinity }}>
      <path d="M15 26 C3 18 3 8 9 6 C12 5 14 7 15 9 C16 7 18 5 21 6 C27 8 27 18 15 26 Z" fill="#d42a6b" stroke={OUT} strokeWidth={1.6} />
    </motion.svg>
  )
}

/** Striped knit scarf — a quiet nod to their favourite wizarding houses (colours only, no crests). */
export function Scarf({ a, b, className = '' }: { a: string; b: string; className?: string }) {
  const stripes = (x: number, y: number, w: number, h: number, n: number) =>
    Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + (i * h) / n} width={w} height={h / n} fill={i % 2 ? b : a} />)
  return (
    <svg viewBox="0 0 80 90" className={className} aria-hidden>
      <defs><clipPath id={`tail-${a}`}><path d="M46 20 L62 22 L58 86 L42 84 Z" /></clipPath></defs>
      <path d="M8 14 Q40 32 72 14 L74 24 Q40 44 6 24 Z" fill={a} stroke="#3b0f3a" strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M20 22 L22 32 M34 26 L35 36 M48 26 L47 36 M60 22 L58 32" stroke={b} strokeWidth={4} />
      <g clipPath={`url(#tail-${a})`}>{stripes(40, 20, 24, 66, 6)}</g>
      <path d="M46 20 L62 22 L58 86 L42 84 Z" fill="none" stroke="#3b0f3a" strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M43 84 l-1 5 M48 85 l0 5 M53 85 l0 5 M57 86 l1 4" stroke={a} strokeWidth={2} strokeLinecap="round" />
    </svg>
  )
}

export function Bat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 120" className={className} aria-label="Cricket bat">
      <rect x={16} y={2} width={8} height={34} rx={3} fill="#2b2b3a" stroke="#3b0f3a" strokeWidth={2} />
      <path d="M10 36 H30 L32 112 Q20 118 8 112 Z" fill="#f3d9a8" stroke="#3b0f3a" strokeWidth={2.4} strokeLinejoin="round" />
      <text x={20} y={80} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={9} fill="#1c4fa3" transform="rotate(90 20 80)">KING 18</text>
    </svg>
  )
}

export function Placard({ text, className = '' }: { text: string; className?: string }) {
  return (
    <motion.div className={`whitespace-nowrap rounded-xl border-[3px] border-peacock bg-paper px-3 py-1.5 text-center font-hand text-2xl font-bold leading-none text-[#1c4fa3] shadow ${className}`}
      animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 1.2, repeat: Infinity }}>{text}</motion.div>
  )
}

/** Shrishti's favourite: Japanese blue rice (butterfly-pea blue), with chopsticks. */
export function BlueRiceBowl({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 60" className={className} aria-label="Bowl of Japanese blue rice">
      {[24, 36, 48].map((x, i) => (
        <motion.path key={x} d={`M${x} 16 q-5 -7 0 -14`} stroke="#c9b9a8" strokeWidth={2} fill="none" strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], y: [0, -4, -8] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }} />
      ))}
      <path d="M50 0 L32 28 M58 3 L38 29" stroke="#b98c5a" strokeWidth={3} strokeLinecap="round" />
      <path d="M8 26 Q12 8 35 10 Q58 8 62 26 Z" fill="#5b8def" stroke="#3b0f3a" strokeWidth={2} />
      {[[18, 20], [26, 15], [34, 19], [42, 14], [50, 20], [30, 24], [44, 24], [22, 24]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={2.6} ry={1.4} fill="#a9c4ff" />)}
      <circle cx={47} cy={18} r={3.4} fill="#f08a9b" stroke="#3b0f3a" strokeWidth={1.2} />
      <path d="M6 26 H64 Q62 54 35 56 Q8 54 6 26 Z" fill="#fffdf9" stroke="#3b0f3a" strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M12 36 Q35 44 58 36" stroke="#5b8def" strokeWidth={2.4} fill="none" />
      <circle cx={35} cy={46} r={3} fill="#d42a6b" />
    </svg>
  )
}
