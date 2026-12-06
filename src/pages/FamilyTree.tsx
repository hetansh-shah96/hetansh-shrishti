import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { FAMILY_TREE, type Person } from '../config'
import { Hetansh, Shrishti } from '../components/Characters'
import { Card, Eyebrow, H2, LockedPage } from '../components/ui'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'

type Side = 'groom' | 'bride'
const GEN_LABEL = ['Grandparents', 'Parents, uncles & aunts', 'Our generation']

function Avatar({ p, side }: { p: Person; side: Side }) {
  if (p.me) return (
    <div className="mx-auto size-11 overflow-hidden rounded-full border-2 border-gold bg-blush">
      {side === 'groom' ? <Hetansh outfit="festive" className="-mt-0.5 w-11" /> : <Shrishti outfit="festive" className="-mt-0.5 w-11" />}
    </div>
  )
  return <div className={`mx-auto grid size-11 place-items-center rounded-full font-display text-lg font-bold text-white ${side === 'groom' ? 'bg-rani' : 'bg-maroon'}`}>{p.name.slice(0, 1)}</div>
}

function PersonCard({ p, side, onOpen }: { p: Person; side: Side; onOpen: (p: Person) => void }) {
  return (
    <motion.button onClick={() => onOpen(p)} whileHover={{ y: -3 }} whileTap={{ scale: 0.95 }}
      className={`w-[4.5rem] rounded-2xl border px-1 pb-1.5 pt-2 text-center ${p.me ? 'border-gold bg-paper shadow-[0_10px_24px_-12px_rgba(201,162,39,.8)]' : 'border-line bg-paper'}`}>
      <Avatar p={p} side={side} />
      <p className="mt-1 truncate text-[12px] font-bold leading-tight">{p.name}</p>
      <p className="truncate text-[10px] font-semibold text-gold-deep">{p.term}</p>
    </motion.button>
  )
}

export default function FamilyTree() {
  if (!isUnlocked(2)) return <LockedPage emoji="🌳" title="The family tree" when={fmtDate(phaseInfo(2).unlock)} teaser="Meet both families, learn who’s Foi, who’s Masa, and finally figure out how you’re related to everyone." />
  return <Tree />
}

function Tree() {
  const [side, setSide] = useState<Side>('groom')
  const [open, setOpen] = useState<Person | null>(null)
  const tree = FAMILY_TREE[side]
  // group couples: a person with `pair` + their partner render side by side
  const rows = [0, 1, 2].map(g => {
    const people = tree.people.filter(p => p.gen === g)
    const used = new Set<string>()
    const groups: Person[][] = []
    for (const p of people) {
      if (used.has(p.id)) continue
      const partner = p.pair ? people.find(x => x.id === p.pair) : undefined
      used.add(p.id); if (partner) used.add(partner.id)
      groups.push(partner ? [p, partner] : [p])
    }
    return groups
  })

  return (
    <div className="space-y-5 pt-6">
      <div><Eyebrow>Who’s who</Eyebrow><H2>Two Shah families, one big tree</H2>
        <p className="mt-1 text-sm text-muted">Tap anyone to see who they are, and what to call them in Gujarati.</p></div>

      <div className="relative grid grid-cols-2 rounded-full border border-line bg-paper p-1">
        {(['groom', 'bride'] as Side[]).map(s => (
          <button key={s} onClick={() => setSide(s)} className="relative z-10 py-2 text-sm font-bold">
            {side === s && <motion.span layoutId="side-pill" className="absolute inset-0 -z-10 rounded-full bg-rani" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className={side === s ? 'text-white' : 'text-ink-soft'}>{FAMILY_TREE[s].label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={side} initial={{ opacity: 0, x: side === 'groom' ? -30 : 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }}>
          <Card className="!px-2">
            <div className="flex flex-col items-center">
              {rows.map((groups, g) => (
                <div key={g} className="flex w-full flex-col items-center">
                  {g > 0 && <motion.div className="h-6 w-0.5 bg-gold" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: g * 0.25 }} style={{ originY: 0 }} />}
                  <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-muted">{GEN_LABEL[g]}</p>
                  <div className="flex flex-wrap justify-center gap-x-3 gap-y-3">
                    {groups.map((grp, i) => (
                      <motion.div key={grp[0].id} className="flex items-center gap-0.5" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: g * 0.25 + i * 0.06 }}>
                        <PersonCard p={grp[0]} side={side} onOpen={setOpen} />
                        {grp[1] && <><span className="text-xs text-rani">♥</span><PersonCard p={grp[1]} side={side} onOpen={setOpen} /></>}
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* where the two trees meet */}
      <Card className="night relative overflow-hidden text-center text-cream">
        <Eyebrow className="text-gold">Where the trees meet</Eyebrow>
        <div className="mt-2 flex items-end justify-center">
          <Hetansh outfit="festive" pose="love" className="w-28" />
          <Shrishti outfit="festive" pose="love" flip className="-ml-6 w-28" />
        </div>
        <p className="font-display text-2xl font-bold">Hetansh <span className="gold-text italic font-normal">&amp;</span> Shrishti</p>
        <p className="text-sm text-white/70">29 May 2027 · two Pilvai families become one</p>
      </Card>

      <Card>
        <Eyebrow>Gujarati relations, decoded</Eyebrow>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          {[['Kaka / Kaki', 'father’s brother / his wife'], ['Foi / Fuva', 'father’s sister / her husband'], ['Mama / Mami', 'mother’s brother / his wife'],
            ['Masi / Masa', 'mother’s sister / her husband'], ['Dada / Dadi', 'father’s parents'], ['Nana / Nani', 'mother’s parents'],
            ['Bhabhi', 'brother’s wife'], ['Jijaji / Banevi', 'sister’s husband']].map(([t, m]) => (
            <div key={t} className="rounded-xl bg-cream p-2.5"><p className="font-bold text-maroon">{t}</p><p className="text-xs text-muted">{m}</p></div>
          ))}
        </div>
      </Card>

      {createPortal(<AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-plum/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div className="w-full max-w-[560px] rounded-t-3xl bg-cream p-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-center" initial={{ y: 300 }} animate={{ y: 0 }} exit={{ y: 300 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }} onClick={e => e.stopPropagation()}>
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-line" />
              <Avatar p={open} side={side} />
              <h3 className="mt-3 font-display text-3xl font-bold">{open.name}</h3>
              <p className="mt-1 text-sm font-bold text-gold-deep">“{open.term}” · {open.meaning}</p>
              {open.note && <p className="mt-3 text-ink-soft">{open.note}</p>}
              <p className="mt-4 text-xs text-muted">{FAMILY_TREE[side].label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </div>
  )
}
