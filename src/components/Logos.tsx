// Logo concepts built with "semantic compounding": two subjects fused into one mark.

const RANI = '#d42a6b', MAROON = '#7a1631', GOLD = '#c9a227', GOLD_D = '#8a6a1f', CREAM = '#fbf6ee', PLUM = '#3b0f3a'

/** 1 · Gathbandhan: the ampersand IS the sacred knot tying H and S. */
export function KnotMark({ className = '', ink = PLUM, lockup = false }: { className?: string; ink?: string; lockup?: boolean }) {
  const eight = 'M156 92 C156 56 196 56 200 92 C204 128 244 128 244 92 C244 56 204 56 200 92 C196 128 156 128 156 92 Z'
  return (
    <svg viewBox={lockup ? '0 0 400 290' : '0 0 400 190'} className={className} role="img" aria-label="H and S joined by a wedding knot">
      {/* knotted cloth (chhedo) tails */}
      <g strokeLinecap="round" fill="none">
        <path d="M200 96 C192 120 180 140 186 176" stroke={GOLD_D} strokeWidth={13} />
        <path d="M200 96 C192 120 180 140 186 176" stroke={RANI} strokeWidth={8} />
        <path d="M200 96 C210 122 224 142 214 172" stroke={GOLD_D} strokeWidth={13} />
        <path d="M200 96 C210 122 224 142 214 172" stroke={MAROON} strokeWidth={8} />
        {[[180, 176], [186, 180], [192, 178], [208, 172], [214, 176], [220, 173]].map(([x, y]) => <path key={`${x}`} d={`M${x} ${y} l-1 9`} stroke={GOLD} strokeWidth={2.5} />)}
      </g>
      {/* the figure-eight knot, gold edge + rani ribbon */}
      <path d={eight} fill="none" stroke={GOLD_D} strokeWidth={15} strokeLinejoin="round" />
      <path d={eight} fill="none" stroke={RANI} strokeWidth={9.5} strokeLinejoin="round" />
      {/* the tie itself: a gold knot bead where the loops cross */}
      <rect x={190} y={82} width={20} height={20} rx={7} fill={GOLD} stroke={GOLD_D} strokeWidth={2.5} transform="rotate(45 200 92)" />
      <path d="M195 92 h10" stroke={GOLD_D} strokeWidth={1.6} strokeLinecap="round" />
      {/* letters */}
      <text x={92} y={128} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={118} fill={ink}>H</text>
      <text x={308} y={128} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={118} fill={ink}>S</text>
      {lockup && <>
        <text x={200} y={236} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={30} fill={ink}>Hetansh &amp; Shrishti</text>
        <text x={200} y={268} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={13} letterSpacing={6} fill={GOLD_D}>29 · 05 · 2027 · MUMBAI</text>
      </>}
    </svg>
  )
}

/** 2 · Shah + Shah: two S's (one mirrored) curve into one heart. */
export function SSHeart({ className = '', color = RANI, accent = GOLD }: { className?: string; color?: string; accent?: string }) {
  const left = 'M100 176 C66 150 30 120 30 82 C30 50 58 34 82 42 C100 48 104 66 96 80 C90 90 78 92 72 84'
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Two letter S forming a heart">
      <path d={left} fill="none" stroke={color} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      <path d={left} fill="none" stroke={color} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" transform="translate(200 0) scale(-1 1)" />
      <path d="M100 172 l7 12 l-7 12 l-7 -12 Z" fill={accent} />
    </svg>
  )
}

/** 3 · Love at First Over: a cricket ball whose stitched seam is a heart. */
export function CricketHeart({ className = '' }: { className?: string }) {
  const heart = 'M100 150 C70 128 52 110 52 88 C52 70 66 58 82 58 C92 58 98 64 100 72 C102 64 108 58 118 58 C134 58 148 70 148 88 C148 110 130 128 100 150 Z'
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Cricket ball with a heart-shaped seam">
      <defs>
        <radialGradient id="ball" cx="38%" cy="32%" r="75%"><stop offset="0%" stopColor="#e0434f" /><stop offset="55%" stopColor="#b51d28" /><stop offset="100%" stopColor="#6e0c15" /></radialGradient>
      </defs>
      <circle cx={100} cy={100} r={84} fill="url(#ball)" />
      <path d={heart} fill="none" stroke="#f6ead6" strokeWidth={10} strokeDasharray="1.6 5.2" />
      <path d={heart} fill="none" stroke="#f6ead6" strokeWidth={2.2} />
      <text x={100} y={110} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={30} fill="#fbf6ee">H<tspan fontStyle="italic" fontWeight={400} fill={GOLD}>&amp;</tspan>S</text>
      <ellipse cx={70} cy={52} rx={22} ry={10} fill="#fff" opacity={0.18} transform="rotate(-30 70 52)" />
    </svg>
  )
}

export const LOGO_COLORS = { RANI, MAROON, GOLD, GOLD_D, CREAM, PLUM }
