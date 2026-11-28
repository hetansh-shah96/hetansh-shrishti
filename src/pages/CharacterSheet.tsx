import type { ReactNode } from 'react'
import { Couple, Hetansh, Shrishti, type Outfit, type Pose } from '../components/Characters'
import { Sparkles, WaxSeal } from '../components/Decor'
import { Bat, BlueRiceBowl, Book, FingerHeart, Laptop, Placard, Puppy, Scarf, VadaPav } from '../components/Props'

// Hidden page (#/characters) used to export the character sheet as an image.

function Panel({ title, sub, bg, children, dark }: { title: string; sub: string; bg: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] border-2 border-gold/50 ${bg}`} style={{ height: bg.includes('col-span-2') ? 470 : 600 }}>
      <div className={`absolute inset-x-0 top-0 z-10 p-5 text-center ${dark ? 'text-cream' : 'text-plum'}`}>
        <h3 className="font-display text-3xl font-bold">{title}</h3>
        <p className={`font-hand text-2xl ${dark ? 'text-blush' : 'text-rani'}`}>{sub}</p>
      </div>
      {children}
    </div>
  )
}

/** A character with an optional prop placed at (x%, y%) of the character box. */
function Char({ who, pose = 'idle', outfit = 'casual', flip, prop, at, w = 220 }: {
  who: 'h' | 's'; pose?: Pose; outfit?: Outfit; flip?: boolean; prop?: ReactNode; at?: [number, number]; w?: number
}) {
  const C = who === 'h' ? Hetansh : Shrishti
  return (
    <div className="relative" style={{ width: w }}>
      <C pose={pose} outfit={outfit} flip={flip} />
      {prop && at && <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>{prop}</div>}
    </div>
  )
}

export default function CharacterSheet() {
  return (
    <div id="sheet" className="paper mx-auto w-[1080px] p-10">
      <header className="mb-8 flex items-center justify-center gap-6 text-center">
        <WaxSeal size={92} />
        <div>
          <p className="text-xs font-bold uppercase tracking-[.3em] text-gold-deep">Character sheet · draft 1</p>
          <h1 className="font-display text-6xl font-bold leading-none text-ink">Cartoon <span className="text-rani">Hetansh</span> <span className="gold-text italic font-normal">&amp;</span> <span className="text-rani">Shrishti</span></h1>
          <p className="mt-2 font-hand text-3xl text-ink-soft">foodies · beach people · K-drama · cricket crazy</p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-6">
        <Panel title="Wedding mode" sub="red bandhani & rani kurta" bg="night" dark>
          <Sparkles count={16} />
          <div className="absolute inset-x-0 bottom-4 mx-auto w-[100%]"><Couple outfit="festive" /></div>
        </Panel>

        <Panel title="Everyday us" sub="hi! 👋" bg="bg-[linear-gradient(#fbf6ee_0_72%,#ede3d2_72%)]">
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-end">
            <Char who="h" pose="wave" />
            <Char who="s" pose="wave" flip />
          </div>
        </Panel>

        <Panel title="Foodie mode" sub="his vada pav, her Japanese blue rice" bg="bg-[linear-gradient(#fbe3ec_0_72%,#e7b9c8_72%)]">
          {['🍜', '🥟', '🌮', '🍕', '🍢', '🍦', '🧆', '🍱'].map((e, i) => (
            <span key={e} className="absolute text-3xl" style={{ left: `${6 + (i % 8) * 11.5}%`, top: `${22 + (i % 2) * 6}%`, transform: `rotate(${(i % 3 - 1) * 14}deg)` }}>{e}</span>
          ))}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-end gap-16">
            <Char who="h" pose="hold" prop={<VadaPav className="w-20" />} at={[92, 64]} />
            <Char who="s" pose="hold" flip prop={<BlueRiceBowl className="w-20" />} at={[8, 62]} />
          </div>
        </Panel>

        <Panel title="Beach day" sub="sunsets, sand & a new best friend" bg="bg-[linear-gradient(#f7b267_0%,#f4845f_40%,#c94f7c_62%)]">
          <div className="absolute left-1/2 top-[34%] size-24 -translate-x-1/2 rounded-full bg-[#ffd27a]" />
          <div className="absolute inset-x-0 top-[44%] h-[16%] bg-[linear-gradient(#5a1752,#7a2a6a)]" />
          <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-x-0 top-[57%] h-10 w-full"><path d="M0 20 Q50 0 100 20 T200 20 T300 20 T400 20 V40 H0 Z" fill="#fffdf9" opacity={0.85} /></svg>
          <div className="absolute inset-x-0 bottom-0 h-[40%] bg-[#f3d9a8]" />
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-end">
            <Char who="h" pose="love" />
            <Char who="s" pose="love" flip />
          </div>
          <div className="absolute bottom-4 right-3 w-32"><Puppy /></div>
          <span className="absolute bottom-24 right-8 text-2xl">♥</span>
        </Panel>

        <Panel title="Weekend mode" sub="his book, her K-drama, our scarves" bg="bg-[linear-gradient(#e9eef7_0_70%,#c9b9a8_70%)]">
          <div className="absolute left-[10%] top-[30%] h-24 w-20 rounded-t-full border-4 border-[#b98c5a] bg-[#cfe6f2]" />
          <div className="absolute right-[12%] top-[28%] grid h-28 w-24 grid-cols-1 gap-1 rounded border-4 border-[#b98c5a] p-1">
            {['#7a1631', '#6a9a5b', '#f2a93b'].map(c => <div key={c} className="flex items-end gap-0.5">{[0, 1, 2, 3].map(i => <i key={i} className="block h-6 w-3 rounded-sm" style={{ background: c, opacity: 0.6 + i * 0.1 }} />)}</div>)}
          </div>
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-end gap-2">
            <div className="relative">
              <Char who="h" pose="hold" prop={<Book className="w-20" />} at={[90, 62]} />
              <Scarf a="#1f6b45" b="#c0c6cc" className="absolute left-[30%] top-[44%] w-[40%]" />
            </div>
            <div className="relative">
              <Char who="s" pose="heart" flip prop={<FingerHeart className="w-9" />} at={[18, 27]} />
              <Scarf a="#f2c230" b="#2a2a2a" className="absolute left-[30%] top-[44%] w-[40%] -scale-x-100" />
            </div>
          </div>
          <div className="absolute bottom-3 right-3 w-24"><Laptop /></div>
        </Panel>

        <Panel title="Match day" sub="Team India, jersey no. 18, always" bg="bg-[linear-gradient(#bfe3f2_0_55%,#7fb069_55%)]">
          <div className="absolute inset-x-[10%] top-[55%] h-[8%] rounded-[50%] bg-[#d9c49a]" />
          {[0, 1, 2].map(i => <div key={i} className="absolute top-[34%] h-16 w-1.5 rounded bg-[#f3d9a8] outline outline-2 outline-plum" style={{ left: `${46 + i * 3}%` }} />)}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-end gap-6">
            <Char who="h" outfit="cricket" pose="hold" prop={<Bat className="w-9 -rotate-[35deg]" />} at={[94, 50]} />
            <Char who="s" outfit="cricket" pose="heart" flip prop={<Placard text="VIRAT 18 ❤" />} at={[12, 18]} />
          </div>
        </Panel>

        <Panel title="The details" sub="tell us what to fix!" bg="bg-paper col-span-2">
          <div className="absolute inset-x-6 bottom-6 top-28 grid grid-cols-2 gap-4">
            {[
              { who: 'h' as const, notes: ['Swept-up hair', 'Full trimmed beard', 'Big happy smile', 'Wristwatch, always', 'White one8 sneakers she gifted 👟', 'Book lover 📖', 'Slytherin 🐍', 'Virat fan 🏏'] },
              { who: 's' as const, notes: ['Long straight hair', 'Gold studs, no bindi', 'Soft smile', 'Red bandhani for the wedding', 'K-drama queen 💗', 'Japanese blue rice 🍚', 'Dog lover 🐶', 'Hufflepuff 🦡', 'Shinchan fan', 'Virat fan 🏏'] },
            ].map(c => (
              <div key={c.who} className="rounded-2xl bg-cream p-3">
                <div className="mx-auto h-44 w-40 overflow-hidden">
                  {c.who === 'h' ? <Hetansh outfit="casual" className="w-40" /> : <Shrishti outfit="casual" className="w-40" />}
                </div>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[15px] font-semibold text-ink-soft">{c.notes.map(n => <li key={n}>✦ {n}</li>)}</ul>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <p className="mt-6 text-center text-sm font-semibold text-muted">Drawn for the Hetansh & Shrishti wedding app · 29 · 05 · 2027</p>
    </div>
  )
}
