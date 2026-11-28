import { useEffect } from 'react'
import { CricketHeart, KnotMark, LOGO_COLORS as C, SSHeart } from '../components/Logos'
import { Crest } from '../components/Crest'

// Hidden page (#/logo): concept board + export targets ([data-logo] boxes, transparent).
const CONCEPTS = [
  { id: 'knot', no: '01', name: 'Gathbandhan', formula: ['H & S', 'the wedding knot'], why: 'The ampersand is the sacred knotted cloth tied during the pheras. Your names, literally tied together.', Mark: () => <KnotMark className="w-full" /> },
  { id: 'ss-heart', no: '02', name: 'Shah + Shah', formula: ['S', 'S (mirrored)'], why: 'Two letter S’s curve into one heart: two Shah families, one heart. Works tiny, as an icon or a seal.', Mark: () => <SSHeart className="mx-auto w-[70%]" /> },
  { id: 'cricket', no: '03', name: 'Love at First Over', formula: ['cricket ball', 'a heart'], why: 'The seam is stitched as a heart: two Virat fans. A playful secondary mark for stickers and the team battle.', Mark: () => <CricketHeart className="mx-auto w-[70%]" /> },
]

export default function LogoBoard() {
  useEffect(() => { document.title = 'Logo concepts' }, [])
  return (
    <div id="board" className="w-[1400px] bg-[#fbf6ee] p-14 text-[#2a1420]">
      <p className="text-sm font-extrabold uppercase tracking-[.35em] text-[#8a6a1f]">Logo exploration · semantic compounding</p>
      <h1 className="mt-2 font-display text-6xl font-bold">Two subjects, one mark</h1>
      <p className="mt-3 max-w-3xl text-lg text-[#75606b]">Each concept fuses two things from your world into a single symbol, the same technique as the passport-stamp Land Rover and the Coke-can fuel nozzle.</p>

      <div className="mt-10 grid grid-cols-3 gap-8">
        {CONCEPTS.map(c => (
          <div key={c.id} className="flex flex-col rounded-[28px] border border-[#e6d9c4] bg-white p-7">
            <p className="font-display text-2xl font-bold text-[#c9a227]">{c.no}</p>
            <h2 className="font-display text-4xl font-bold">{c.name}</h2>
            <p className="mt-2 text-base font-bold text-[#b81f5a]">{c.formula[0]} <span className="text-[#c9a227]">+</span> {c.formula[1]}</p>
            <div data-logo={c.id} className="my-6 flex h-[260px] items-center justify-center p-4"><c.Mark /></div>
            <p className="text-[15px] leading-relaxed text-[#4a2f3b]">{c.why}</p>
            {/* at small sizes */}
            <div className="mt-6 flex items-end gap-5 border-t border-[#e6d9c4] pt-5">
              <div className="grid size-24 place-items-center rounded-[22px] p-3" style={{ background: C.PLUM }}>
                {c.id === 'knot' ? <KnotMark ink={C.CREAM} className="w-full" /> : c.id === 'ss-heart' ? <SSHeart color={C.CREAM} className="w-full" /> : <CricketHeart className="w-full" />}
              </div>
              <div className="grid size-12 place-items-center rounded-xl bg-[#fbf6ee] p-1.5">{c.id === 'knot' ? <KnotMark className="w-full" /> : c.id === 'ss-heart' ? <SSHeart className="w-full" /> : <CricketHeart className="w-full" />}</div>
              <div className="grid size-8 place-items-center">{c.id === 'knot' ? <KnotMark className="w-full" /> : c.id === 'ss-heart' ? <SSHeart className="w-full" /> : <CricketHeart className="w-full" />}</div>
              <p className="text-xs text-[#75606b]">app icon · 48px · favicon</p>
            </div>
          </div>
        ))}
      </div>

      {/* final crest */}
      <div className="mt-12 grid grid-cols-2 gap-8">
        <div className="rounded-[28px] border border-[#e6d9c4] bg-white p-8 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[.35em] text-[#8a6a1f]">Final crest · on paper</p>
          <div data-logo="crest" className="mx-auto mt-4 w-[560px]"><Crest className="w-full" /></div>
        </div>
        <div className="rounded-[28px] p-8 text-center" style={{ background: C.PLUM }}>
          <p className="text-sm font-extrabold uppercase tracking-[.35em] text-[#c9a227]">Final crest · on plum</p>
          <div data-logo="crest-dark" className="mx-auto mt-4 w-[560px]"><Crest ink="#f3d6de" textInk="#e8c860" className="w-full" /></div>
        </div>
      </div>

      {/* recommended system */}
      <div className="mt-12 grid grid-cols-[1.3fr_1fr] gap-8">
        <div className="rounded-[28px] p-10 text-center" style={{ background: C.PLUM }}>
          <p className="text-sm font-extrabold uppercase tracking-[.35em] text-[#c9a227]">Recommended: primary lockup</p>
          <div data-logo="lockup-dark" className="mx-auto mt-6 w-[560px] p-2"><KnotMark lockup ink={C.CREAM} className="w-full" /></div>
        </div>
        <div className="rounded-[28px] border border-[#e6d9c4] bg-white p-10 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[.35em] text-[#8a6a1f]">Same lockup on paper</p>
          <div data-logo="lockup" className="mx-auto mt-6 w-[440px] p-2"><KnotMark lockup className="w-full" /></div>
          <p className="mt-4 text-sm text-[#75606b]">Use 02 (S+S heart) as the small mark: seal, favicon, app icon. Use 03 for stickers & the team battle.</p>
        </div>
      </div>
    </div>
  )
}
