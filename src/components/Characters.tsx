import { motion } from 'motion/react'

// Cartoon Hetansh & Shrishti — chibi style, flat fills, plum outlines, brand palette.
// Drawn on a 200×300 canvas each. Poses: idle | wave | love (arm out toward partner).

const OUT = '#3b0f3a'
const SW = 2.6
const SKIN_H = '#d9a07a'
const SKIN_S = '#e6b08e'
const HAIR = '#22140f'
const BLUSH = '#f08a9b'

export type Pose = 'idle' | 'wave' | 'love' | 'heart' | 'hold'
export type Outfit = 'festive' | 'casual' | 'cricket'
type Props = { pose?: Pose; className?: string; outfit?: Outfit; flip?: boolean }

function Eyes({ cx = 100, cy = 92, gap = 21 }: { cx?: number; cy?: number; gap?: number }) {
  return (
    <motion.g
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 4.2, times: [0, 0.9, 0.93, 0.96, 1], repeat: Infinity }}
    >
      {[-1, 1].map(s => (
        <g key={s}>
          <ellipse cx={cx + s * gap} cy={cy} rx={7.5} ry={9.5} fill={OUT} />
          <circle cx={cx + s * gap + 2.5} cy={cy - 3.5} r={2.6} fill="#fff" />
          <circle cx={cx + s * gap - 2.5} cy={cy + 3} r={1.2} fill="#fff" />
        </g>
      ))}
    </motion.g>
  )
}

function Arm({ x, y, side, skin, sleeve, pose }: { x: number; y: number; side: 1 | -1; skin: string; sleeve: string; pose: Pose }) {
  // side 1 = character's left (screen right)
  const rest = side * -8
  const wave = side === 1 && pose === 'wave'
  const love = side === 1 && pose === 'love' // reaches toward the partner standing on the right
  const up = side === 1 && pose === 'heart' // K-drama finger heart by the cheek
  const hold = side === 1 && pose === 'hold' // holding a plate / bowl out front
  const target = wave ? -150 : love ? -62 : up ? -158 : hold ? -48 : rest
  return (
    <motion.g
      style={{ originX: 0.5, originY: 0 }} // fill-box: top-centre of the arm = shoulder
      initial={{ rotate: rest }}
      animate={wave ? { rotate: [-140, -165, -140] } : { rotate: target }}
      transition={wave ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' } : { type: 'spring', stiffness: 120, damping: 12 }}
    >
      <path d={`M${x - 9} ${y} L${x - 8} ${y + 52} L${x + 8} ${y + 52} L${x + 9} ${y} Z`} fill={sleeve} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={x} cy={y + 60} r={9} fill={skin} stroke={OUT} strokeWidth={SW} />
    </motion.g>
  )
}

export function Hetansh({ pose = 'idle', className, outfit = 'festive', flip }: Props) {
  const festive = outfit === 'festive'
  const cricket = outfit === 'cricket'
  const kurta = festive ? '#d42a6b' : cricket ? '#1c4fa3' : '#1f2a44' // rani kurta | India #18 jersey | navy tee
  const trim = festive ? '#f2c14e' : cricket ? '#f28c28' : '#3a4a6e'
  const pants = festive ? '#fbf6ee' : cricket ? '#16306b' : '#4a6fa5'
  return (
    <svg viewBox="0 0 200 300" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-label="Cartoon Hetansh">
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
        {/* legs + mojris */}
        <path d={festive ? 'M80 236 L79 282 L96 282 L99 238 Z' : 'M70 206 L76 282 L97 282 L100 214 Z'} fill={pants} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d={festive ? 'M101 238 L104 282 L121 282 L120 236 Z' : 'M100 214 L103 282 L124 282 L130 206 Z'} fill={pants} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M72 280 Q86 274 99 282 L99 291 L70 291 Z" fill={festive ? OUT : '#fffdf9'} stroke={OUT} strokeWidth={festive ? 0 : 2} />
        <path d="M101 282 Q114 274 128 280 L130 291 L101 291 Z" fill={festive ? OUT : '#fffdf9'} stroke={OUT} strokeWidth={festive ? 0 : 2} />
        {/* the white sneakers Shrishti gifted him — little gold accent */}
        {!festive && <path d="M78 286 L92 283 M107 283 L121 286" stroke="#c9a227" strokeWidth={2.4} strokeLinecap="round" />}
        {!festive && <text x={114} y={289.6} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={5.5} fill="#3b0f3a">one8</text>}
        {/* arms behind body */}
        <Arm x={64} y={156} side={-1} skin={SKIN_H} sleeve={kurta} pose={pose} />
        <Arm x={136} y={156} side={1} skin={SKIN_H} sleeve={kurta} pose={pose} />
        {/* kurta */}
        <path d={festive ? 'M66 150 Q100 138 134 150 L146 246 Q100 256 54 246 Z' : 'M64 150 Q100 138 136 150 L138 214 Q100 222 62 214 Z'} fill={kurta} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        {festive ? <>
          <path d="M100 144 L100 196" stroke={trim} strokeWidth={3} />
          {[160, 172, 184].map(y => <circle key={y} cx={100} cy={y} r={2.2} fill={trim} />)}
          <path d="M58 236 Q100 246 142 236" stroke={trim} strokeWidth={3} fill="none" />
          {[[76, 200], [124, 206], [84, 224], [116, 226], [100, 214], [80, 172], [122, 178]].map(([x, y]) => (
            <g key={`${x}${y}`} fill="#f7c6d6"><circle cx={x - 3} cy={y} r={2.4} /><circle cx={x + 3} cy={y} r={2.4} /><circle cx={x} cy={y - 3} r={2.4} /><circle cx={x} cy={y + 3} r={2.4} /><circle cx={x} cy={y} r={1.6} fill={trim} /></g>
          ))}
        </> : <path d="M88 148 L100 162 L112 148" stroke={trim} strokeWidth={3} fill="none" />}
        {cricket && <>
          <path d="M66 150 Q72 162 64 172 M134 150 Q128 162 136 172" stroke={trim} strokeWidth={4} fill="none" />
          <text x={100} y={198} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={30} fill="#fffdf9">18</text>
        </>}
        {/* wristwatch */}
        <rect x={58} y={208} width={12} height={7} rx={2} fill="#2b2b3a" transform="rotate(8 64 211)" />
        {/* neck + collar */}
        <rect x={90} y={128} width={20} height={18} fill={SKIN_H} stroke={OUT} strokeWidth={SW} />
        <path d="M86 146 Q100 136 114 146" stroke={trim} strokeWidth={4} fill="none" />
        {/* head */}
        <ellipse cx={45} cy={96} rx={8} ry={11} fill={SKIN_H} stroke={OUT} strokeWidth={SW} />
        <ellipse cx={155} cy={96} rx={8} ry={11} fill={SKIN_H} stroke={OUT} strokeWidth={SW} />
        <ellipse cx={100} cy={90} rx={55} ry={58} fill={SKIN_H} stroke={OUT} strokeWidth={SW} />
        {/* beard */}
        <path d="M46 92 Q46 150 100 152 Q154 150 154 92 Q150 118 132 122 Q116 110 100 112 Q84 110 68 122 Q50 118 46 92 Z" fill={HAIR} />
        {/* big smile */}
        <path d="M80 120 Q100 140 120 120 Q100 126 80 120 Z" fill="#fff" stroke={OUT} strokeWidth={2} strokeLinejoin="round" />
        {/* hair: volume swept up */}
        <path d="M44 88 Q36 34 84 22 Q112 12 140 26 Q166 42 158 88 Q152 64 136 56 Q126 66 104 60 Q78 64 62 56 Q48 66 44 88 Z" fill={HAIR} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M84 24 Q110 8 136 22 Q118 22 104 30 Z" fill="#3a241b" />
        <Eyes />
        <path d="M70 74 Q79 68 88 73" stroke={HAIR} strokeWidth={4.5} strokeLinecap="round" fill="none" />
        <path d="M112 73 Q121 68 130 74" stroke={HAIR} strokeWidth={4.5} strokeLinecap="round" fill="none" />
        <ellipse cx={68} cy={108} rx={9} ry={5} fill={BLUSH} opacity={0.55} />
        <ellipse cx={132} cy={108} rx={9} ry={5} fill={BLUSH} opacity={0.55} />
      </motion.g>
    </svg>
  )
}

export function Shrishti({ pose = 'idle', className, outfit = 'festive', flip }: Props) {
  const festive = outfit === 'festive'
  const cricket = outfit === 'cricket'
  const saree = festive ? '#d2232f' : cricket ? '#1c4fa3' : '#fffdf9' // red bandhani | India #18 jersey dress | white dress
  const border = festive ? '#e0b43a' : cricket ? '#f28c28' : '#e8d9c4'
  const blouse = festive ? '#c9a227' : cricket ? '#1c4fa3' : '#fffdf9'
  const dots = festive ? '#fff3e0' : '#f08a9b' // bandhani dots | tiny pink florals
  return (
    <svg viewBox="0 0 200 300" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-label="Cartoon Shrishti">
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
        {/* long hair behind */}
        <motion.path
          d="M46 92 Q38 170 52 222 Q74 232 84 214 L116 214 Q126 232 148 222 Q162 170 154 92 Z"
          fill={HAIR} stroke={OUT} strokeWidth={SW} strokeLinejoin="round"
          animate={{ skewX: [0, 1.5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <Arm x={66} y={156} side={-1} skin={SKIN_S} sleeve={blouse} pose={pose} />
        <Arm x={134} y={156} side={1} skin={SKIN_S} sleeve={blouse} pose={pose} />
        {/* saree body */}
        <path d="M68 150 Q100 140 132 150 L152 286 Q100 296 48 286 Z" fill={saree} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M50 276 Q100 288 150 276" stroke={border} strokeWidth={5} fill="none" />
        {/* pallu across */}
        {cricket && <text transform={flip ? "translate(200 0) scale(-1 1)" : undefined} x={100} y={214} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={30} fill="#fffdf9">18</text>}
        {festive && <>
          <path d="M124 148 L134 154 L74 250 L58 240 Z" fill="#b51d28" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M130 152 L66 246" stroke={border} strokeWidth={4} />
        </>}
        {/* bandhani dots */}
        {!cricket && Array.from({ length: festive ? 26 : 14 }, (_, i) => [62 + ((i * 37) % 78), 172 + ((i * 41) % 100)]).map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={festive ? 1.6 : 2.2} fill={dots} />)}
        {/* neck + necklace */}
        <rect x={91} y={128} width={18} height={18} fill={SKIN_S} stroke={OUT} strokeWidth={SW} />
        <path d="M86 146 Q100 160 114 146" stroke="#c9a227" strokeWidth={3} fill="none" />
        <circle cx={100} cy={156} r={3.5} fill="#d42a6b" stroke="#c9a227" strokeWidth={1.5} />
        {/* head */}
        <ellipse cx={100} cy={90} rx={53} ry={56} fill={SKIN_S} stroke={OUT} strokeWidth={SW} />
        {/* earrings */}
        <circle cx={48} cy={112} r={4} fill="#c9a227" stroke={OUT} strokeWidth={1.5} />
        <circle cx={152} cy={112} r={4} fill="#c9a227" stroke={OUT} strokeWidth={1.5} />
        {/* hair top with side part */}
        <path d="M44 100 Q40 36 100 30 Q160 36 156 100 Q150 70 128 56 Q110 50 92 54 Q66 62 56 84 Q50 92 44 100 Z" fill={HAIR} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M92 32 Q84 44 86 56" stroke="#3a241b" strokeWidth={2} fill="none" />
        <Eyes cy={96} gap={20} />
        {/* lashes */}
        <path d="M71 86 l-6 -4 M129 86 l6 -4" stroke={OUT} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M72 78 Q80 73 88 77" stroke={HAIR} strokeWidth={3} strokeLinecap="round" fill="none" />
        <path d="M112 77 Q120 73 128 78" stroke={HAIR} strokeWidth={3} strokeLinecap="round" fill="none" />
        <path d="M88 120 Q100 130 112 120" stroke={OUT} strokeWidth={3} strokeLinecap="round" fill="none" />
        <ellipse cx={70} cy={112} rx={9} ry={5} fill={BLUSH} opacity={0.6} />
        <ellipse cx={130} cy={112} rx={9} ry={5} fill={BLUSH} opacity={0.6} />
      </motion.g>
    </svg>
  )
}

/** The pair, holding hands, with hearts floating up between them. */
export function Couple({ className = '', outfit = 'festive', hearts = true, pose }: { className?: string; outfit?: 'festive' | 'casual'; hearts?: boolean; pose?: Pose }) {
  return (
    <div className={`relative flex items-end justify-center ${className}`}>
      <Hetansh pose={pose ?? 'love'} outfit={outfit} className="w-1/2 -mr-[9%]" />
      <Shrishti pose={pose ?? 'love'} outfit={outfit} className="w-1/2 -ml-[9%]" flip />
      {hearts && <FloatingHearts />}
    </div>
  )
}

export function FloatingHearts({ count = 5 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[10%] mx-auto h-1/2 w-24">
      {Array.from({ length: count }, (_, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 text-rani"
          style={{ left: `${15 + ((i * 37) % 70)}%`, fontSize: 12 + (i % 3) * 6 }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -110, opacity: [0, 1, 0], x: [0, i % 2 ? 10 : -10, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.7, ease: 'easeOut' }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  )
}
