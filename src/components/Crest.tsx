// The Gathbandhan crest: interlocking H & S tied by the sacred knot, with peacock feather (Krishna),
// lotus, mandala crown, marigolds and a dotted gold frame. Primary logo for large uses.
const MAROON = '#8c1d3f', RANI = '#d42a6b', GOLD = '#c9a227', GOLD_D = '#8a6a1f', GOLD_L = '#e8c860'

function Feather() {
  // quill: quadratic curve from (392,420) to (512,150), control (470,330)
  const P0 = [392, 420], P1 = [478, 330], P2 = [512, 150]
  const at = (t: number) => [0, 1].map(i => (1 - t) ** 2 * P0[i] + 2 * (1 - t) * t * P1[i] + t ** 2 * P2[i])
  const tan = (t: number) => { const d = [0, 1].map(i => 2 * (1 - t) * (P1[i] - P0[i]) + 2 * t * (P2[i] - P1[i])); const l = Math.hypot(d[0], d[1]); return [d[0] / l, d[1] / l] }
  const barbs = []
  for (let k = 0; k <= 46; k++) {
    const t = 0.18 + (k / 46) * 0.8, [x, y] = at(t), [dx, dy] = tan(t), len = 8 + 34 * Math.sin(Math.PI * Math.min(1, (t - 0.18) / 0.82) * 0.9)
    for (const s of [1, -1]) barbs.push(<path key={`${k}${s}`} d={`M${x} ${y} q${(-dy * s - dx * 0.4) * len * 0.6} ${(dx * s - dy * 0.4) * len * 0.6} ${(-dy * s - dx * 0.9) * len} ${(dx * s - dy * 0.9) * len}`} stroke={['#3f7f6a', '#1f8a8a', '#7fae6a', '#c9a227'][k % 4]} strokeWidth={1.1} fill="none" opacity={0.85} />)
  }
  const [ex, ey] = at(0.86)
  return (
    <g>
      {barbs}
      <path d={`M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} stroke={GOLD_D} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <g transform={`translate(${ex} ${ey}) rotate(-62)`}>
        <ellipse rx={30} ry={21} fill="#2f7d5a" opacity={0.9} />
        <ellipse rx={23} ry={16} fill={GOLD_L} />
        <ellipse rx={17} ry={12} fill="#1f8a8a" />
        <ellipse rx={11} ry={8} fill="#1c3f9a" />
        <ellipse cx={-2} rx={5.5} ry={4.5} fill="#0d1b4a" />
      </g>
    </g>
  )
}

function Lotus({ x, y }: { x: number; y: number }) {
  const petal = (rot: number, len: number, w: number, fill: string) =>
    <path key={`${rot}${len}`} d={`M0 0 C${w} ${-len * 0.4} ${w * 0.6} ${-len * 0.85} 0 ${-len} C${-w * 0.6} ${-len * 0.85} ${-w} ${-len * 0.4} 0 0 Z`} fill={fill} stroke={GOLD} strokeWidth={1.4} transform={`rotate(${rot})`} />
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-70, 70].map(r => petal(r, 40, 16, '#f6c9d6'))}
      {[-42, 42].map(r => petal(r, 52, 18, '#f2b3c6'))}
      {[-18, 18].map(r => petal(r, 60, 18, '#ee9db5'))}
      {petal(0, 66, 19, '#f4b6c8')}
      <path d="M-46 4 C-20 12 20 12 46 4" stroke={GOLD} strokeWidth={2} fill="none" />
    </g>
  )
}

function Marigold({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={Math.cos((i / 14) * Math.PI * 2) * r * 0.75} cy={Math.sin((i / 14) * Math.PI * 2) * r * 0.75} r={r * 0.42} fill={i % 2 ? '#f2a93b' : '#f6c04f'} />)}
      <circle r={r * 0.45} fill="#e08a1e" /><circle r={r * 0.2} fill="#b8650f" />
    </g>
  )
}

function Star({ x, y, s = 9 }: { x: number; y: number; s?: number }) {
  return <path d={`M${x} ${y - s} L${x + s * 0.25} ${y - s * 0.25} L${x + s} ${y} L${x + s * 0.25} ${y + s * 0.25} L${x} ${y + s} L${x - s * 0.25} ${y + s * 0.25} L${x - s} ${y} L${x - s * 0.25} ${y - s * 0.25} Z`} fill={GOLD} />
}

function Mandala({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 13 }, (_, i) => {
        const a = 180 + (i / 12) * 180
        return <ellipse key={i} cx={0} cy={-26} rx={7} ry={20} fill="none" stroke={GOLD} strokeWidth={1.3} transform={`rotate(${a - 270})`} />
      })}
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={Math.cos(Math.PI + (i / 8) * Math.PI) * 48} cy={Math.sin(Math.PI + (i / 8) * Math.PI) * 48} r={2.2} fill={GOLD} />)}
      <circle r={9} fill={GOLD_L} stroke={GOLD_D} strokeWidth={1.4} />
    </g>
  )
}

export function Crest({ className = '', ink = MAROON, textInk = GOLD_D, showNames = true }: { className?: string; ink?: string; textInk?: string; showNames?: boolean }) {
  const eight = 'M266 258 C266 232 296 232 300 258 C304 284 334 284 334 258 C334 232 304 232 300 258 C296 284 266 284 266 258 Z'
  const ribbon = (d: string, inner: string) => <>
    <path d={d} stroke={GOLD_D} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={inner} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
  return (
    <svg viewBox={showNames ? '0 0 600 620' : '0 0 600 520'} className={className} role="img" aria-label="Hetansh and Shrishti crest: H and S tied by a wedding knot">
      {/* frame */}
      <circle cx={300} cy={268} r={222} fill="none" stroke={GOLD} strokeWidth={2.4} strokeDasharray="0.1 9" strokeLinecap="round" />
      <circle cx={300} cy={268} r={210} fill="none" stroke={GOLD} strokeWidth={0.8} opacity={0.5} />
      <Mandala x={300} y={82} />
      <Marigold x={78} y={268} /><Marigold x={522} y={268} />
      <Star x={300} y={30} s={11} /><Star x={140} y={110} /><Star x={462} y={104} s={7} /><Star x={118} y={420} s={7} /><Star x={480} y={430} />
      {/* letters: S behind, H in front */}
      <text x={368} y={372} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={290} fill={GOLD} stroke={GOLD_D} strokeWidth={2} paintOrder="stroke">S</text>
      <Feather />
      <text x={226} y={372} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={290} fill={ink} stroke={GOLD} strokeWidth={1.6} paintOrder="stroke">H</text>
      {/* gathbandhan: cloth across both letters, knotted in the middle, tails falling */}
      {ribbon('M128 236 C176 220 230 262 266 258', RANI)}
      {ribbon('M334 258 C372 254 420 226 466 244', RANI)}
      {ribbon('M300 266 C290 310 270 352 282 420', RANI)}
      {ribbon('M300 266 C312 312 334 350 320 414', MAROON)}
      {[[276, 420], [282, 424], [288, 422], [314, 414], [320, 418], [326, 415]].map(([px, py]) => <path key={px} d={`M${px} ${py} l-1 10`} stroke={GOLD} strokeWidth={2.4} strokeLinecap="round" />)}
      <path d={eight} fill="none" stroke={GOLD_D} strokeWidth={15} strokeLinejoin="round" />
      <path d={eight} fill="none" stroke={RANI} strokeWidth={10} strokeLinejoin="round" />
      <rect x={290} y={248} width={20} height={20} rx={7} fill={GOLD} stroke={GOLD_D} strokeWidth={2.5} transform="rotate(45 300 258)" />
      <Lotus x={300} y={470} />
      {showNames && <>
        <text x={300} y={560} textAnchor="middle" fontFamily="Bodoni Moda, Georgia, serif" fontWeight={700} fontSize={31} letterSpacing={4} fill={textInk}>HETANSH &amp; SHRISHTI</text>
        {[1, -1].map(s => <path key={s} d={`M${300 + s * 232} 549 c${s * 12} -8 ${s * 22} 6 ${s * 34} -1 c${s * 7} -4 ${s * 3} -11 ${s * -3} -8`} stroke={GOLD} strokeWidth={2} fill="none" strokeLinecap="round" />)}
        <text x={300} y={596} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={15} letterSpacing={7} fill={GOLD}>29 · 05 · 2027 · MUMBAI</text>
      </>}
    </svg>
  )
}
