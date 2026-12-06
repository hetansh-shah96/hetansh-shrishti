import { motion, AnimatePresence } from 'motion/react'
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { STAYS, TRAVEL_TIPS } from '../config'
import { Btn, Card, Eyebrow, H2, LockedPage, useToast } from '../components/ui'
import { InviteCodeEntry } from '../components/JoinGate'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'

type Mode = 'flight' | 'train' | 'car' | 'bus' | 'local'
type Plan = { id: string; traveller: string; people: number; from_city: string | null; mode: Mode; ref: string | null; arrive_date: string; arrive_time: string | null; depart_date: string | null; staying_at: string | null; need_pickup: boolean; share_cab: boolean; notes: string | null }
type BoardRow = { id: string; traveller: string; family: string; people: number; from_city: string | null; mode: Mode; arrive_date: string; arrive_time: string | null; share_cab: boolean; mine: boolean }

const MODES: { id: Mode; icon: string; label: string; ref?: string }[] = [
  { id: 'flight', icon: '✈️', label: 'Flight', ref: 'Flight no.' }, { id: 'train', icon: '🚆', label: 'Train', ref: 'Train no.' },
  { id: 'car', icon: '🚗', label: 'Car' }, { id: 'bus', icon: '🚌', label: 'Bus' }, { id: 'local', icon: '🏠', label: 'Already in Mumbai' },
]
const icon = (m: Mode) => MODES.find(x => x.id === m)?.icon ?? '🧳'
const dayLabel = (d: string) => new Date(d + 'T00:00:00+05:30').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
const hour = (t: string | null) => (t ? Number(t.slice(0, 2)) : NaN)
const input = 'w-full rounded-xl border border-line bg-white px-3 py-2.5 text-[15px] outline-none focus:border-rani'
const blank = { traveller: '', people: 1, from_city: '', mode: 'flight' as Mode, ref: '', arrive_date: '2027-05-28', arrive_time: '', depart_date: '2027-05-30', staying_at: '', need_pickup: false, share_cab: true, notes: '' }

export default function Travel() {
  const p2 = phaseInfo(2)
  if (!isUnlocked(2)) return <LockedPage emoji="🚕" title="The travel desk" when={fmtDate(p2.unlock)} teaser="Share how you’re reaching Mumbai, find cab buddies landing at the same time, and ask us for a pickup." />
  return <TravelDesk />
}

function TravelDesk() {
  const toast = useToast()
  const code = localStorage.getItem('hs-invite') ?? ''
  const [data, setData] = useState<{ mine: Plan[]; board: BoardRow[] } | null>(null)
  const [err, setErr] = useState('')
  const [editing, setEditing] = useState<Plan | 'new' | null>(null)

  const load = useCallback(async () => {
    if (!code) return setErr('noinvite')
    const { data, error } = await sb.rpc('travel_board', { p_code: code })
    if (error) return setErr('badinvite')
    setData(data as { mine: Plan[]; board: BoardRow[] })
  }, [code])
  useEffect(() => { load() }, [load])

  const cancel = async (p: Plan) => {
    const { error } = await sb.rpc('travel_cancel', { p_code: code, p_id: p.id })
    if (error) return toast('Could not remove, try again')
    toast('Removed'); load()
  }

  // Cab buddies: others arriving the same day by the same mode within ~2 hours, who are open to sharing.
  const buddies = useMemo(() => {
    if (!data) return [] as BoardRow[]
    const mine = data.mine.filter(m => m.share_cab && m.mode !== 'local')
    return data.board.filter(b => !b.mine && b.share_cab && mine.some(m => m.arrive_date === b.arrive_date && m.mode === b.mode &&
      (isNaN(hour(m.arrive_time)) || isNaN(hour(b.arrive_time)) || Math.abs(hour(m.arrive_time) - hour(b.arrive_time)) <= 2)))
  }, [data])

  const byDay = useMemo(() => {
    const g: Record<string, BoardRow[]> = {}
    data?.board.forEach(b => (g[b.arrive_date] ||= []).push(b))
    return Object.entries(g).sort(([a], [b]) => a.localeCompare(b))
  }, [data])
  const totalPeople = data?.board.reduce((a, b) => a + b.people, 0) ?? 0

  return (
    <div className="space-y-5 pt-6">
      <div><Eyebrow>Travel desk</Eyebrow><H2>Getting to Mumbai</H2>
        <p className="mt-1 text-sm text-muted">Tell us how you’re arriving. We’ll plan pickups, and you can find cab buddies.</p></div>

      {err === 'noinvite' ? <InviteCodeEntry why="The travel desk" onDone={() => location.reload()} /> : err ? (
        <Card className="text-center">
          <div className="text-4xl">💌</div>
          <p className="mt-2 font-bold">We couldn’t find your invite</p>
          <p className="mt-1 text-sm text-muted">The travel desk works from the personal link we sent you on WhatsApp. Tap it once on this phone and come back here.</p>
        </Card>
      ) : !data ? <p className="py-10 text-center font-hand text-2xl text-rani">Checking the arrivals board…</p> : <>
        {/* my plans */}
        <Card>
          <div className="flex items-center justify-between"><Eyebrow>Your travel</Eyebrow>{data.mine.length > 0 && !editing && <Btn variant="ghost" className="!px-3 !py-1.5 text-xs" onClick={() => setEditing('new')}>＋ Add another</Btn>}</div>
          {data.mine.length === 0 && !editing && (
            <div className="mt-3 text-center">
              <p className="text-sm text-muted">No plans yet. Add one for each group travelling separately.</p>
              <Btn className="mt-3" onClick={() => setEditing('new')}>＋ Add my travel</Btn>
            </div>
          )}
          <ul className="mt-2 space-y-2">
            {data.mine.map(p => (
              <li key={p.id} className="rounded-2xl bg-cream p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold">{icon(p.mode)} {p.traveller}{p.people > 1 ? ` +${p.people - 1}` : ''}</p>
                  <div className="flex shrink-0 gap-1.5">
                    <button className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-bold" onClick={() => setEditing(p)}>Edit</button>
                    <button className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-bold text-muted" onClick={() => cancel(p)}>Remove</button>
                  </div>
                </div>
                <p className="text-sm text-ink-soft">{dayLabel(p.arrive_date)}{p.arrive_time ? `, ${p.arrive_time}` : ''}{p.from_city ? ` · from ${p.from_city}` : ''}{p.ref ? ` · ${p.ref}` : ''}</p>
                <p className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-bold">
                  {p.need_pickup && <span className="rounded-full bg-rani/15 px-2 py-0.5 text-rani">pickup requested</span>}
                  {p.share_cab && <span className="rounded-full bg-leaf/20 px-2 py-0.5 text-[#2f6b3a]">open to cab-share</span>}
                  {p.staying_at && <span className="rounded-full bg-line px-2 py-0.5 text-muted">staying: {p.staying_at}</span>}
                </p>
              </li>
            ))}
          </ul>
          <AnimatePresence>{editing && <PlanForm code={code} plan={editing === 'new' ? null : editing} onDone={saved => { setEditing(null); if (saved) { toast('Saved ✈️'); load() } }} />}</AnimatePresence>
        </Card>

        {buddies.length > 0 && (
          <Card className="night text-cream">
            <Eyebrow className="text-gold">Cab buddies 🚕</Eyebrow>
            <p className="mt-1 text-sm text-white/75">Arriving the same day, same way, around the same time:</p>
            <ul className="mt-2 space-y-1.5">{buddies.map(b => <li key={b.id} className="rounded-xl bg-white/10 px-3 py-2 text-sm"><b>{b.traveller}</b> ({b.family}) · {icon(b.mode)} {b.arrive_time || 'time TBC'}{b.from_city ? ` from ${b.from_city}` : ''}</li>)}</ul>
            <p className="mt-2 text-xs text-white/60">Say hi in the family group, or ask us to connect you.</p>
          </Card>
        )}

        {/* arrivals board */}
        <Card>
          <div className="flex items-baseline justify-between"><Eyebrow>Arrivals board</Eyebrow><span className="text-xs text-muted">{totalPeople} people so far</span></div>
          {byDay.length === 0 && <p className="mt-3 text-center text-sm text-muted">Be the first to add your travel!</p>}
          <div className="mt-3 space-y-4">
            {byDay.map(([day, rows]) => (
              <div key={day}>
                <p className="text-xs font-extrabold uppercase tracking-widest text-rani">{dayLabel(day)}</p>
                <ul className="mt-1.5 space-y-1.5">
                  {rows.map((b, i) => (
                    <motion.li key={b.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 ${b.mine ? 'bg-blush/60' : 'bg-cream'}`}>
                      <span className="w-12 shrink-0 font-display text-lg font-bold tabular-nums text-maroon">{b.arrive_time || '—'}</span>
                      <span className="text-xl">{icon(b.mode)}</span>
                      <span className="min-w-0 flex-1 truncate text-sm"><b>{b.traveller}</b>{b.people > 1 ? ` +${b.people - 1}` : ''} <span className="text-muted">· {b.family}{b.from_city ? ` · ${b.from_city}` : ''}</span></span>
                      {b.share_cab && <span title="Open to cab-share" className="text-sm">🤝</span>}
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </>}

      <Card>
        <Eyebrow>Where to stay</Eyebrow>
        <p className="mt-1 text-sm text-muted">Hotels near Flag’s Banquet, Evershine Mall. Rates change daily, so check before booking. Staying with family? Just add it in your travel plan.</p>
        <ul className="mt-3 space-y-2">
          {STAYS.map(h => (
            <li key={h.name}>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + ' ' + h.area + ' Mumbai')}`} target="_blank" rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl bg-cream p-3">
                <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${h.tier === 'Closest' ? 'bg-rani text-white' : h.tier === 'Premium' ? 'bg-gold text-plum' : 'bg-line text-ink-soft'}`}>{h.tier}</span>
                <span className="min-w-0 flex-1"><span className="block font-bold">{h.name}</span><span className="block text-xs text-muted">{h.area}</span><span className="mt-0.5 block text-sm text-ink-soft">{h.note}</span></span>
                <span className="text-rani">📍</span>
              </a>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <Eyebrow>Good to know</Eyebrow>
        <div className="mt-3 space-y-3">
          {TRAVEL_TIPS.map(t => (
            <div key={t.title} className="flex gap-3"><span className="text-2xl">{t.icon}</span><div><p className="font-bold">{t.title}</p><p className="text-sm text-ink-soft">{t.text}</p></div></div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function PlanForm({ code, plan, onDone }: { code: string; plan: Plan | null; onDone: (saved: boolean) => void }) {
  const toast = useToast()
  const [f, setF] = useState(() => plan ? { ...blank, ...Object.fromEntries(Object.entries(plan).map(([k, v]) => [k, v ?? ''])) } as typeof blank : blank)
  const [busy, setBusy] = useState(false)
  const mode = MODES.find(m => m.id === f.mode)!
  async function save(e: FormEvent) {
    e.preventDefault(); setBusy(true)
    const { error } = await sb.rpc('travel_save', { p_code: code, p_id: plan?.id ?? null, p_plan: f })
    setBusy(false)
    if (error) return toast(error.message.includes('name') ? 'Add a name 🙏' : 'Could not save, check the date and try again')
    onDone(true)
  }
  const set = <K extends keyof typeof blank>(k: K, v: (typeof blank)[K]) => setF(p => ({ ...p, [k]: v }))
  return (
    <motion.form onSubmit={save} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
      <div className="mt-3 space-y-3 rounded-2xl border border-line p-3">
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <div><label className="text-xs font-bold" htmlFor="t-name">Who’s travelling?</label>
            <input id="t-name" className={`${input} mt-1`} value={f.traveller} onChange={e => set('traveller', e.target.value)} placeholder="e.g. Dipti & kids" required /></div>
          <div><label className="text-xs font-bold" htmlFor="t-people">People</label>
            <input id="t-people" type="number" min={1} max={30} className={`${input} mt-1 w-20`} value={f.people} onChange={e => set('people', Number(e.target.value))} /></div>
        </div>
        <div className="flex flex-wrap gap-1.5">{MODES.map(m => (
          <button type="button" key={m.id} onClick={() => set('mode', m.id)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${f.mode === m.id ? 'border-rani bg-rani text-white' : 'border-line bg-paper'}`}>{m.icon} {m.label}</button>))}</div>
        <div className="grid grid-cols-2 gap-2">
          <div><label className="text-xs font-bold" htmlFor="t-date">Arriving on</label><input id="t-date" type="date" className={`${input} mt-1`} value={f.arrive_date} onChange={e => set('arrive_date', e.target.value)} required /></div>
          <div><label className="text-xs font-bold" htmlFor="t-time">At (approx.)</label><input id="t-time" type="time" className={`${input} mt-1`} value={f.arrive_time} onChange={e => set('arrive_time', e.target.value)} /></div>
        </div>
        {f.mode !== 'local' && (
          <div className="grid grid-cols-2 gap-2">
            <div><label className="text-xs font-bold" htmlFor="t-from">From</label><input id="t-from" className={`${input} mt-1`} value={f.from_city} onChange={e => set('from_city', e.target.value)} placeholder="Ahmedabad" /></div>
            {mode.ref && <div><label className="text-xs font-bold" htmlFor="t-ref">{mode.ref}</label><input id="t-ref" className={`${input} mt-1`} value={f.ref} onChange={e => set('ref', e.target.value)} placeholder={f.mode === 'flight' ? '6E 123' : '12901'} /></div>}
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <div><label className="text-xs font-bold" htmlFor="t-stay">Staying at</label><input id="t-stay" className={`${input} mt-1`} value={f.staying_at} onChange={e => set('staying_at', e.target.value)} placeholder="Hotel / relative" /></div>
          <div><label className="text-xs font-bold" htmlFor="t-dep">Leaving on</label><input id="t-dep" type="date" className={`${input} mt-1`} value={f.depart_date} onChange={e => set('depart_date', e.target.value)} /></div>
        </div>
        {f.mode !== 'local' && (
          <div className="space-y-1.5">
            <label className="check flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="size-4 accent-rani" checked={f.need_pickup} onChange={e => set('need_pickup', e.target.checked)} /> Please arrange a pickup for us</label>
            <label className="check flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="size-4 accent-rani" checked={f.share_cab} onChange={e => set('share_cab', e.target.checked)} /> Happy to share a cab with others</label>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2"><Btn type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save'}</Btn><Btn variant="ghost" onClick={() => onDone(false)}>Cancel</Btn></div>
      </div>
    </motion.form>
  )
}
