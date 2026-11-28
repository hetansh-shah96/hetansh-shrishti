import { ScriptMark, SealMark, ThreadMark } from '../components/Logos2'

// Hidden page (#/logo2): logo directions v2.
export default function LogoBoard2() {
  const tile = 'flex flex-col items-center rounded-[28px] p-8'
  return (
    <div id="board2" className="w-[1400px] bg-[#f6f1e8] p-14 text-[#2a1420]">
      <p className="text-sm font-extrabold uppercase tracking-[.35em] text-[#7d6118]">Logo directions · round 2</p>
      <h1 className="mt-2 font-display text-6xl font-bold">Quiet, confident, yours</h1>
      <div className="mt-10 grid grid-cols-3 gap-8">
        <div className={`${tile} bg-[#fbf8f2]`}><p className="self-start font-display text-3xl font-bold">A · Thread</p><p className="self-start text-sm text-[#75606b]">The gathbandhan as one fine gold thread</p><div data-logo="v2-thread" className="mt-6 w-[340px]"><ThreadMark className="w-full" /></div></div>
        <div className={`${tile} bg-[#fbf8f2]`}><p className="self-start font-display text-3xl font-bold">B · Seal</p><p className="self-start text-sm text-[#75606b]">Gold foil on a jewel-tone badge</p><div data-logo="v2-seal-emerald" className="mt-6 w-[330px]"><SealMark className="w-full" /></div></div>
        <div className={`${tile} bg-[#fbf8f2]`}><p className="self-start font-display text-3xl font-bold">C · Script</p><p className="self-start text-sm text-[#75606b]">Flowing initials, two linked rings</p><div data-logo="v2-script" className="mt-6 w-[340px]"><ScriptMark className="w-full" /></div></div>
        <div className={`${tile} bg-[#1a0f1c]`}><div data-logo="v2-thread-dark" className="w-[300px]"><ThreadMark ink="#f6efe2" className="w-full" /></div><p className="mt-3 text-sm text-[#cbb9a0]">A on night</p></div>
        <div className={`${tile} bg-[#1a0f1c]`}><div data-logo="v2-seal-wine" className="w-[290px]"><SealMark bg="#5c1430" className="w-full" /></div><p className="mt-3 text-sm text-[#cbb9a0]">B in wine</p></div>
        <div className={`${tile} bg-[#1a0f1c]`}><div data-logo="v2-seal-navy" className="w-[290px]"><SealMark bg="#16234a" className="w-full" /></div><p className="mt-3 text-sm text-[#cbb9a0]">B in midnight navy</p></div>
      </div>
    </div>
  )
}
