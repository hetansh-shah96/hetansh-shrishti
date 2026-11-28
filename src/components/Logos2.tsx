// Logo directions v2: minimal, confident monograms. No illustrations, no skylines.
import { useId } from 'react'
const GOLD = '#b8922a', GOLD_L = '#e6c76a', GOLD_D = '#7d6118'
const SERIF = 'Bodoni Moda, Didot, Georgia, serif'
const SCRIPT = 'Great Vibes, Pinyon Script, cursive'
const SANS = 'Manrope, system-ui, sans-serif'

function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={GOLD_D} /><stop offset="35%" stopColor={GOLD_L} /><stop offset="55%" stopColor={GOLD} /><stop offset="80%" stopColor="#f3dc8f" /><stop offset="100%" stopColor={GOLD_D} />
      </linearGradient>
    </defs>
  )
}

/** Text set around a circle. */
function Ring({ r, text, size, fill, id, start = 0 }: { r: number; text: string; size: number; fill: string; id: string; start?: number }) {
  return (
    <>
      <path id={id} d={`M200 ${200 - r} a${r} ${r} 0 1 1 -0.01 0`} fill="none" />
      <text fontFamily={SANS} fontWeight={700} fontSize={size} letterSpacing={size * 0.35} fill={fill}>
        <textPath href={`#${id}`} startOffset={`${start}%`} textLength={2 * Math.PI * r - 6} lengthAdjust="spacing">{text}</textPath>
      </text>
    </>
  )
}

/** A · Thread: overlapped H and S, one fine gold thread knotted between them; names and date on the ring. */
export function ThreadMark({ ink = '#2a1420', className = '' }: { ink?: string; className?: string }) {
  const u = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="H and S joined by a fine gold knot">
      <GoldDefs id={`tg${u}`} />
      <circle cx={200} cy={200} r={182} fill="none" stroke={`url(#tg${u})`} strokeWidth={1.6} />
      <circle cx={200} cy={200} r={146} fill="none" stroke={`url(#tg${u})`} strokeWidth={0.8} />
      <Ring id={`tr${u}`} r={162} text="HETANSH ✦ SHRISHTI ✦ 29 · 05 · 2027 ✦ " size={14} fill={ink} />
      <text x={168} y={250} textAnchor="middle" fontFamily={SERIF} fontWeight={500} fontSize={180} fill={ink} stroke={ink} strokeWidth={2.2}>H</text>
      <text x={238} y={278} textAnchor="middle" fontFamily={SERIF} fontWeight={400} fontStyle="italic" fontSize={180} fill={`url(#tg${u})`}>S</text>
      {/* the thread: enters across H, knots between the letters, trails into S */}
      <path d="M96 196 C140 186 170 200 196 196 C214 193 214 176 202 176 C190 176 192 196 208 200 C230 206 262 196 300 206" fill="none" stroke={`url(#tg${u})`} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M204 200 C200 222 194 238 198 262 M206 201 C214 222 220 236 214 258" fill="none" stroke={`url(#tg${u})`} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={204} cy={190} r={3.2} fill={`url(#tg${u})`} />
    </svg>
  )
}

/** B · Seal: gold-foil serif H&S on a jewel-tone badge with a ribbon banner. */
export function SealMark({ bg = '#123b33', className = '' }: { bg?: string; className?: string }) {
  const u = useId().replace(/:/g, '')
  const g = `url(#sg${u})`
  return (
    <svg viewBox="0 0 400 430" className={className} role="img" aria-label="Gold H and S seal with ribbon">
      <GoldDefs id={`sg${u}`} />
      <defs>
        <radialGradient id={`sbg${u}`} cx="40%" cy="35%" r="75%"><stop offset="0%" stopColor={bg} stopOpacity={0.85} /><stop offset="100%" stopColor={bg} /></radialGradient>
        <pattern id={`jl${u}`} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 0 L22 11 L11 22 L0 11 Z" fill="none" stroke="#ffffff" strokeOpacity={0.05} strokeWidth={1} /></pattern>
      </defs>
      <circle cx={200} cy={200} r={186} fill={g} />
      <circle cx={200} cy={200} r={178} fill={`url(#sbg${u})`} />
      <circle cx={200} cy={200} r={178} fill={`url(#jl${u})`} />
      <circle cx={200} cy={200} r={164} fill="none" stroke={g} strokeWidth={1.2} strokeDasharray="0.1 7" strokeLinecap="round" />
      <text x={200} y={232} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={150} fill={g} stroke={g} strokeWidth={2.4} letterSpacing={-6}>
        H<tspan fontStyle="italic" fontWeight={400} fontSize={110} dy={-8}>&amp;</tspan><tspan dy={8}>S</tspan>
      </text>
      <text x={200} y={96} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={12} letterSpacing={5} fill={GOLD_L}>29 · 05 · 2027</text>
      {/* ribbon */}
      <path d="M38 306 L362 306 L346 330 L362 354 L38 354 L54 330 Z" fill="#f6efe2" stroke={g} strokeWidth={2} />
      <path d="M38 306 L20 318 L38 354 Z M362 306 L380 318 L362 354 Z" fill="#e4d6bd" />
      <text x={200} y={338} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={24} letterSpacing={2} fill="#3a1d2c">Hetansh &amp; Shrishti</text>
    </svg>
  )
}

/** C · Script: flowing script H & S with two linked rings in a thin gold wreath. */
export function ScriptMark({ className = '' }: { className?: string }) {
  const u = useId().replace(/:/g, '')
  const g = `url(#cg${u})`
  const leaves = []
  for (const [from, to] of [[112, 248], [-68, 68]]) {
    for (let i = 0; i <= 12; i++) {
      const th = ((from + ((to - from) * i) / 12) * Math.PI) / 180, x = 200 + 166 * Math.cos(th), y = 200 + 166 * Math.sin(th)
      const rot = (th * 180) / Math.PI + 90 + (i % 2 ? 28 : -28)
      leaves.push(<ellipse key={`${from}${i}`} cx={x} cy={y} rx={8} ry={3.2} fill="none" stroke={g} strokeWidth={1.3} transform={`rotate(${rot} ${x} ${y})`} />)
    }
  }
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Script H and S with linked rings">
      <GoldDefs id={`cg${u}`} />
      <circle cx={200} cy={200} r={184} fill="#f8e7e4" />
      <path d="M135 352 A166 166 0 0 1 135 48 M265 48 A166 166 0 0 1 265 352" fill="none" stroke={g} strokeWidth={1.2} />
      {leaves}
      <text x={156} y={236} textAnchor="middle" fontFamily={SCRIPT} fontSize={176} fill={g}>H</text>
      <text x={250} y={252} textAnchor="middle" fontFamily={SCRIPT} fontSize={176} fill={g}>S</text>
      <circle cx={190} cy={286} r={16} fill="none" stroke={g} strokeWidth={3.2} />
      <circle cx={211} cy={286} r={16} fill="none" stroke={g} strokeWidth={3.2} />
      <text x={200} y={340} textAnchor="middle" fontFamily={SERIF} fontWeight={400} fontSize={20} letterSpacing={1.5} fill="#6b4a2a">Hetansh &amp; Shrishti</text>
    </svg>
  )
}
