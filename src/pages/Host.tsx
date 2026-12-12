import { motion, AnimatePresence } from 'motion/react'
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { DAYS, HOUSES, SITE_URL, WHATSAPP_REMINDER, WHATSAPP_SHARE, WHATSAPP_TEMPLATE, type House } from '../config'
import { Btn, Card, Eyebrow, H2, useToast } from '../components/ui'
import { sb } from '../lib/supabase'
import { Checkins, HostLive, StatusControl } from '../components/HostLive'

// Private host console (#/host). Access is a long random key; only its hash is in the database.

type DayRsvp = { coming: boolean; count: number }
type Rsvp = { id: string; name: string; phone: string | null; events: Record<string, DayRsvp>; dietary: string | null; coming_from: string | null; message: string | null; song: string | null; created_at: string; updated_at: string }
type Family = { id: string; code: string; display_name: string; side: 'groom' | 'bride' | 'both'; events: string[]; max_guests: number; phone: string | null; notes: string | null; created_at: string; opened_at: string | null; archived: boolean; source?: 'host' | 'link'; rsvp: Rsvp | null }
type Dash = { families: Family[]; open_rsvps: Rsvp[]; houses: Record<string, number> }
type Filter = 'all' | 'unopened' | 'opened' | 'replied' | 'archived'

const KEY = 'hs-host-key'
const SENT = 'hs-host-sent'
const input = 'w-full rounded-xl border border-line bg-white px-3 py-2.5 text-[15px] outline-none focus:border-action'
const SIDE_LABEL = { groom: 'Hetansh’s side', bride: 'Shrishti’s side', both: 'Both sides' }

const linkFor = (code: string) => `${SITE_URL}#/i/${code}`
const waNumber = (phone: string | null) => {
  const d = (phone ?? '').replace(/\D/g, '')
  if (d.length === 10) return '91' + d
  if (d.length === 11 && d.startsWith('0')) return '91' + d.slice(1)
  return d
}
const waLink = (f: Family, tpl = WHATSAPP_TEMPLATE) => `https://wa.me/${waNumber(f.phone)}?text=${encodeURIComponent(tpl.replace('{name}', f.display_name).replace('{link}', linkFor(f.code)))}`
const status = (f: Family): Exclude<Filter, 'all'> => f.archived ? 'archived' : f.rsvp ? 'replied' : f.opened_at ? 'opened' : 'unopened'
const STATUS_STYLE = { replied: 'bg-leaf/20 text-[#2f6b3a]', opened: 'bg-marigold/25 text-gold-deep', unopened: 'bg-line text-muted', archived: 'bg-ink/10 text-muted' }
const STATUS_TEXT = { replied: 'Replied', opened: 'Opened, no reply', unopened: 'Not opened', archived: 'Archived' }
const fmt = (iso: string | null) => iso ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : ''

function loadSent(): Set<string> { try { return new Set(JSON.parse(localStorage.getItem(SENT) ?? '[]')) } catch { return new Set() } }

export default function Host() {
  const toast = useToast()
  const [key, setKey] = useState(() => localStorage.getItem(KEY) ?? '')
  const [authed, setAuthed] = useState(false)
  const [dash, setDash] = useState<Dash | null>(null)
  const [role, setRole] = useState<'host' | 'coordinator' | null>(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async (k = key) => {
    const { data: r } = await sb.rpc('staff_role', { p_key: k })
    if (r === 'coordinator') { setRole('coordinator'); setAuthed(true); return true }
    const { data, error } = r === 'host' ? await sb.rpc('host_dashboard', { p_key: k }) : { data: null, error: true }
    if (error) { setAuthed(false); setRole(null); localStorage.removeItem(KEY); return false }
    setRole('host'); setDash(data as Dash); setAuthed(true); return true
  }, [key])

  useEffect(() => { if (key) load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function signIn(e: FormEvent) {
    e.preventDefault(); setBusy(true)
    const ok = await load(key.trim())
    setBusy(false)
    if (ok) { localStorage.setItem(KEY, key.trim()); toast('Welcome back 🙏') } else toast('That key didn’t work. Check Private/HOST_KEY.txt')
  }

  const out = () => { localStorage.removeItem(KEY); setAuthed(false); setRole(null); setKey('') }
  if (authed && role === 'coordinator') return <CoordinatorConsole hostKey={key.trim()} signOut={out} />
  if (!authed || !dash) return (
    <div className="pt-16">
      <Card className="text-center">
        <div className="text-5xl">🔐</div>
        <Eyebrow className="mt-3">Hosts only</Eyebrow>
        <H2>Hosts & coordinators</H2>
        <p className="mt-2 text-sm text-muted">Paste the host key from <b>Wedding › Private › HOST_KEY.txt</b>. This browser will remember it.</p>
        <form onSubmit={signIn} className="mt-4 space-y-3">
          <input id="hostkey" type="password" autoComplete="off" className={input} value={key} onChange={e => setKey(e.target.value)} placeholder="Host key" />
          <Btn type="submit" disabled={busy || !key.trim()} className="w-full">{busy ? 'Checking…' : 'Open console'}</Btn>
        </form>
      </Card>
    </div>
  )
  return <Console dash={dash} hostKey={key.trim()} reload={() => load()} signOut={() => { localStorage.removeItem(KEY); setAuthed(false); setKey('') }} />
}

function Console({ dash, hostKey, reload, signOut }: { dash: Dash; hostKey: string; reload: () => Promise<boolean>; signOut: () => void }) {
  const toast = useToast()
  const [filter, setFilter] = useState<Filter>('all')
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState<Family | 'new' | null>(null)
  const [importing, setImporting] = useState(false)
  const [sent, setSent] = useState(loadSent)

  const live = dash.families.filter(f => !f.archived)
  const allRsvps = [...live.map(f => f.rsvp).filter((r): r is Rsvp => !!r), ...dash.open_rsvps]
  const stats = useMemo(() => {
    const perDay = Object.fromEntries(DAYS.map(d => [d.id, { yes: 0, no: 0, heads: 0 }]))
    const diet: Record<string, number> = {}, from: Record<string, number> = {}
    for (const r of allRsvps) {
      let anyYes = false
      for (const d of DAYS) {
        const e = r.events?.[d.id]; if (!e) continue
        if (e.coming) { perDay[d.id].yes++; perDay[d.id].heads += e.count || 0; anyYes = true } else perDay[d.id].no++
      }
      if (anyYes && r.dietary) diet[r.dietary] = (diet[r.dietary] ?? 0) + 1
      if (anyYes && r.coming_from) from[r.coming_from] = (from[r.coming_from] ?? 0) + 1
    }
    return { perDay, diet, from }
  }, [dash]) // eslint-disable-line react-hooks/exhaustive-deps

  // Same phone number or same name twice: probably one family replying twice. Only a hint; the host decides.
  const twin = new Set<string>()
  const seen = new Map<string, string>()
  for (const f of live) for (const k of [waNumber(f.phone), f.display_name.trim().toLowerCase()]) {
    if (!k) continue
    const other = seen.get(k)
    if (other && other !== f.id) { twin.add(f.id); twin.add(other) } else seen.set(k, f.id)
  }
  const bySide = (s: Family['side']) => live.filter(f => f.side === s).reduce((n, f) => { const e = f.rsvp?.events?.wedding; return n + (e?.coming ? e.count || 0 : 0) }, 0)
  const shareText = WHATSAPP_SHARE.replace('{link}', SITE_URL)

  const counts = { all: live.length, unopened: 0, opened: 0, replied: 0, archived: 0 } as Record<Filter, number>
  dash.families.forEach(f => counts[status(f)]++)
  const shown = dash.families.filter(f => (filter === 'all' ? !f.archived : status(f) === filter) && f.display_name.toLowerCase().includes(q.toLowerCase()))

  const markSent = (id: string) => { const s = new Set(sent).add(id); setSent(s); localStorage.setItem(SENT, JSON.stringify([...s])) }
  const copy = async (text: string, msg: string) => { try { await navigator.clipboard.writeText(text); toast(msg) } catch { toast('Copy failed, long-press to copy instead') } }
  const archive = async (f: Family, v: boolean) => {
    const { error } = await sb.rpc('host_set_archived', { p_key: hostKey, p_id: f.id, p_archived: v })
    if (error) return toast('Could not update, try again')
    toast(v ? `Archived ${f.display_name}. Their link no longer works.` : `Restored ${f.display_name}`); reload()
  }
  const exportCsv = () => {
    const esc = (v: unknown) => `"${String(v ?? '').replaceAll('"', '""')}"`
    const head = ['Family', 'Side', 'Phone', 'Status', 'Link', ...DAYS.flatMap(d => [`${d.date.slice(8)} May coming`, `${d.date.slice(8)} May count`]), 'RSVP name', 'RSVP phone', 'Food', 'From', 'Song', 'Message']
    const rows = dash.families.map(f => [f.display_name, f.side, f.phone, STATUS_TEXT[status(f)], linkFor(f.code),
      ...DAYS.flatMap(d => { const e = f.rsvp?.events?.[d.id]; return [e ? (e.coming ? 'yes' : 'no') : '', e?.coming ? e.count : ''] }),
      f.rsvp?.name, f.rsvp?.phone, f.rsvp?.dietary, f.rsvp?.coming_from, f.rsvp?.song, f.rsvp?.message])
    dash.open_rsvps.forEach(r => rows.push(['(open link)', '', '', 'Replied', '', ...DAYS.flatMap(d => { const e = r.events?.[d.id]; return [e ? (e.coming ? 'yes' : 'no') : '', e?.coming ? e.count : ''] }), r.name, r.phone, r.dietary, r.coming_from, r.song, r.message]))
    const csv = [head, ...rows].map(r => r.map(esc).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' }))
    a.download = `wedding-rsvps-${new Date().toISOString().slice(0, 10)}.csv`; a.click()
  }

  const totalHouses = Object.values(dash.houses).reduce((a, b) => a + b, 0)
  return (
    <div className="space-y-5 pt-6">
      <div className="flex items-start justify-between gap-3">
        <div><Eyebrow>Host console</Eyebrow><H2>Guest list & RSVPs</H2></div>
        <div className="flex shrink-0 gap-1.5"><Btn variant="ghost" className="!px-3 !py-2 text-xs" onClick={() => reload().then(() => toast('Refreshed'))}>↻ Refresh</Btn><Btn variant="ghost" className="!px-3 !py-2 text-xs" onClick={signOut}>Sign out</Btn></div>
      </div>

      <Card>
        <h3 className="font-display text-2xl font-bold">One link for everyone</h3>
        <p className="mt-1 text-sm text-muted">Send it to groups and let people forward it. Everyone who replies shows up below as their own entry.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Btn href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}>WhatsApp</Btn>
          <Btn variant="ghost" onClick={() => copy(shareText, 'Message copied')}>Copy message</Btn>
        </div>
      </Card>

      {/* overview */}
      <div className="grid grid-cols-2 gap-3">
        {DAYS.map(d => (
          <Card key={d.id} className="!p-4">
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-gold-deep">{d.date.slice(8)} May{d.tentative ? ' · tentative' : ''}</p>
            <p className="mt-1 font-display text-4xl font-bold tabular-nums text-palm">{stats.perDay[d.id].heads}</p>
            <p className="text-xs font-semibold text-muted">guests coming · {stats.perDay[d.id].yes} yes, {stats.perDay[d.id].no} no</p>
          </Card>
        ))}
      </div>
      <Card className="!p-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          {([['all', 'On the list'], ['replied', 'Replied'], ['opened', 'Opened'], ['unopened', 'Not opened']] as const).map(([k, l]) => (
            <div key={k}><p className="font-display text-2xl font-bold tabular-nums">{counts[k]}</p><p className="text-[11px] font-semibold text-muted">{l}</p></div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs font-semibold text-ink-soft">Coming on 29 May: Hetansh’s side {bySide('groom')} · Shrishti’s side {bySide('bride')} · Both {bySide('both')}</p>
        {counts.all > 0 && (
          <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-line">
            <div className="bg-leaf" style={{ width: `${(counts.replied / counts.all) * 100}%` }} />
            <div className="bg-marigold" style={{ width: `${(counts.opened / counts.all) * 100}%` }} />
          </div>
        )}
        {dash.open_rsvps.length > 0 && <p className="mt-2 text-xs text-muted">+ {dash.open_rsvps.length} RSVP(s) from the general link (no personal invite).</p>}
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <Card className="!p-4"><Eyebrow>Food (yes RSVPs)</Eyebrow>
          <ul className="mt-2 space-y-1 text-sm">{Object.entries(stats.diet).sort((a, b) => b[1] - a[1]).map(([k, v]) => <li key={k} className="flex justify-between"><span>{k}</span><b className="tabular-nums">{v}</b></li>)}
            {!Object.keys(stats.diet).length && <li className="text-muted">No replies yet</li>}</ul></Card>
        <Card className="!p-4"><Eyebrow>Travelling from</Eyebrow>
          <ul className="mt-2 space-y-1 text-sm">{Object.entries(stats.from).sort((a, b) => b[1] - a[1]).map(([k, v]) => <li key={k} className="flex justify-between"><span>{k}</span><b className="tabular-nums">{v}</b></li>)}
            {!Object.keys(stats.from).length && <li className="text-muted">No replies yet</li>}</ul></Card>
      </div>

      {/* actions */}
      <div className="grid grid-cols-3 gap-2">
        <Btn onClick={() => { setEditing('new'); setImporting(false) }}>＋ Family</Btn>
        <Btn variant="ghost" onClick={() => { setImporting(v => !v); setEditing(null) }}>Bulk add</Btn>
        <Btn variant="ghost" onClick={exportCsv}>Export CSV</Btn>
      </div>
      <AnimatePresence>
        {editing && <FamilyForm key="form" hostKey={hostKey} family={editing === 'new' ? null : editing} onDone={saved => { setEditing(null); if (saved) reload() }} />}
        {importing && <ImportBox key="imp" hostKey={hostKey} onDone={n => { setImporting(false); if (n) { toast(`Added ${n} families`); reload() } }} />}
      </AnimatePresence>

      {/* families */}
      <Card>
        <div className="flex items-center justify-between gap-2"><Eyebrow>Families</Eyebrow><span className="text-xs text-muted">{shown.length} shown</span></div>
        <input className={`${input} mt-3`} placeholder="Search families" value={q} onChange={e => setQ(e.target.value)} />
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {(['all', 'unopened', 'opened', 'replied', 'archived'] as Filter[]).map(k => (
            <button key={k} onClick={() => setFilter(k)} className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold ${filter === k ? 'border-action bg-action text-on-action' : 'border-line bg-paper text-ink-soft'}`}>
              {k === 'all' ? 'All' : STATUS_TEXT[k]} · {counts[k]}
            </button>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-line">
          {shown.map(f => {
            const st = status(f)
            return (
              <li key={f.id} className="py-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{f.display_name}</p>
                    <p className="text-xs text-muted">{SIDE_LABEL[f.side]} · up to {f.max_guests} · {f.events.map(e => DAYS.find(d => d.id === e)?.date.slice(8) + ' May').join(', ')}{f.phone ? ` · ${f.phone}` : ''}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-extrabold ${STATUS_STYLE[st]}`}>{STATUS_TEXT[st]}{st === 'opened' ? ` ${fmt(f.opened_at)}` : ''}</span>
                </div>
                {twin.has(f.id) && !f.archived && <p className="mt-1 text-xs font-bold text-gold-deep">Same name or number as another entry. Archive one if it’s a repeat.</p>}
                {f.rsvp && (
                  <p className="mt-1 text-sm text-ink-soft">
                    {DAYS.filter(d => f.rsvp!.events?.[d.id]).map(d => { const e = f.rsvp!.events[d.id]; return `${d.date.slice(8)} May: ${e.coming ? `✅ ${e.count}` : '❌'}` }).join(' · ')}
                    {f.rsvp.dietary ? ` · ${f.rsvp.dietary}` : ''}
                  </p>
                )}
                {f.rsvp?.message && <p className="mt-1 rounded-lg bg-cream px-2 py-1 text-xs italic text-ink-soft">“{f.rsvp.message}”</p>}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {!f.archived && <>
                    {f.source !== 'link' && <a href={waLink(f)} target="_blank" rel="noreferrer" onClick={() => markSent(f.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold text-white ${sent.has(f.id) ? 'bg-leaf/70' : 'bg-[#25a35a]'}`}>
                      {sent.has(f.id) ? '✓ WhatsApp again' : 'WhatsApp invite'}
                    </a>}
                    {!f.rsvp && sent.has(f.id) && <a href={waLink(f, WHATSAPP_REMINDER)} target="_blank" rel="noreferrer" className="rounded-full border border-[#25a35a] px-3 py-1.5 text-xs font-bold text-[#1d7a44]">⏰ Nudge</a>}
                    <button onClick={() => copy(linkFor(f.code), 'Link copied')} className="rounded-full border border-line px-3 py-1.5 text-xs font-bold">Copy link</button>
                    <button onClick={() => setEditing(f)} className="rounded-full border border-line px-3 py-1.5 text-xs font-bold">Edit</button>
                  </>}
                  <button onClick={() => archive(f, !f.archived)} className="rounded-full border border-line px-3 py-1.5 text-xs font-bold text-muted">{f.archived ? 'Restore' : 'Archive'}</button>
                </div>
              </li>
            )
          })}
          {!shown.length && <li className="py-6 text-center text-sm text-muted">{dash.families.length ? 'Nobody matches this filter.' : 'No families yet. Tap “＋ Family” or “Bulk add” to start your guest list.'}</li>}
        </ul>
      </Card>

      {dash.open_rsvps.length > 0 && (
        <Card><Eyebrow>RSVPs from the general link</Eyebrow>
          <ul className="mt-2 divide-y divide-line text-sm">{dash.open_rsvps.map(r => (
            <li key={r.id} className="py-2"><b>{r.name}</b>{r.phone ? ` · ${r.phone}` : ''}<br />
              <span className="text-muted">{DAYS.filter(d => r.events?.[d.id]).map(d => { const e = r.events[d.id]; return `${d.date.slice(8)} May: ${e.coming ? `✅ ${e.count}` : '❌'}` }).join(' · ')}</span></li>))}</ul>
        </Card>
      )}

      <TravelHost hostKey={hostKey} />

      <CapsuleHost hostKey={hostKey} />

      <HostLive hostKey={hostKey} families={dash.families} />

      <Card>
        <Eyebrow>Songs for the pheras & notes</Eyebrow>
        <ul className="mt-2 space-y-2 text-sm">
          {allRsvps.filter(r => r.song || r.message).map(r => (
            <li key={r.id} className="rounded-xl bg-cream p-2.5"><b>{r.name}</b>{r.song && <span className="text-muted"> · 🎶 {r.song}</span>}{r.message && <p className="mt-0.5 italic text-ink-soft">“{r.message}”</p>}</li>
          ))}
          {!allRsvps.some(r => r.song || r.message) && <li className="text-muted">Nothing yet.</li>}
        </ul>
      </Card>

      <Card>
        <Eyebrow>Pureblood house cup</Eyebrow>
        <div className="mt-2 grid grid-cols-4 gap-2 text-center text-sm">
          {(Object.keys(HOUSES) as House[]).map(h => <div key={h}><div className="text-2xl">{HOUSES[h].emoji}</div><b className="tabular-nums">{dash.houses[h] ?? 0}</b><p className="text-[10px] text-muted">{HOUSES[h].name.replace('House ', '')}</p></div>)}
        </div>
        <p className="mt-2 text-center text-xs text-muted">{totalHouses} guests sorted so far</p>
      </Card>
    </div>
  )
}

function FamilyForm({ hostKey, family, onDone }: { hostKey: string; family: Family | null; onDone: (saved: boolean) => void }) {
  const toast = useToast()
  const [f, setF] = useState({ name: family?.display_name ?? '', side: family?.side ?? 'both', events: family?.events ?? DAYS.map(d => d.id), max: family?.max_guests ?? 4, phone: family?.phone ?? '', notes: family?.notes ?? '' })
  const [busy, setBusy] = useState(false)
  async function save(e: FormEvent) {
    e.preventDefault(); setBusy(true)
    const { error } = await sb.rpc('host_save_family', { p_key: hostKey, p_id: family?.id ?? null, p_display_name: f.name, p_side: f.side, p_events: f.events, p_max_guests: f.max, p_phone: f.phone, p_notes: f.notes })
    setBusy(false)
    if (error) return toast(error.message.includes('required') ? 'Add a family name' : 'Could not save, try again')
    toast(family ? 'Saved' : `Added ${f.name}. Their link is ready.`); onDone(true)
  }
  return (
    <motion.form onSubmit={save} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
      <Card>
        <Eyebrow>{family ? 'Edit family' : 'Add a family'}</Eyebrow>
        <label className="mt-3 block text-xs font-bold" htmlFor="fam-name">How should we greet them?</label>
        <input id="fam-name" className={`${input} mt-1`} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="e.g. Shah Kaka & family" required />
        <label className="mt-3 block text-xs font-bold" htmlFor="fam-phone">WhatsApp number</label>
        <input id="fam-phone" inputMode="tel" className={`${input} mt-1`} value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="98xxxxxxxx" />
        <p className="mt-3 text-xs font-bold">Side</p>
        <div className="mt-1 flex flex-wrap gap-2">{(['groom', 'bride', 'both'] as const).map(s => (
          <button type="button" key={s} onClick={() => setF({ ...f, side: s })} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${f.side === s ? 'border-action bg-action text-on-action' : 'border-line'}`}>{SIDE_LABEL[s]}</button>))}</div>
        <p className="mt-3 text-xs font-bold">Invited to</p>
        <div className="mt-1 flex flex-wrap gap-2">{DAYS.map(d => {
          const on = f.events.includes(d.id)
          return <button type="button" key={d.id} onClick={() => setF({ ...f, events: on ? f.events.filter(x => x !== d.id) : [...f.events, d.id] })}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold ${on ? 'border-action bg-action text-on-action' : 'border-line'}`}>{d.date.slice(8)} May · {d.title}</button>
        })}</div>
        <div className="mt-3 flex items-center justify-between"><span className="text-xs font-bold">Max guests</span>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Fewer" className="size-8 rounded-full border border-line" onClick={() => setF({ ...f, max: Math.max(1, f.max - 1) })}>−</button>
            <b className="w-6 text-center tabular-nums">{f.max}</b>
            <button type="button" aria-label="More" className="size-8 rounded-full border border-line" onClick={() => setF({ ...f, max: Math.min(30, f.max + 1) })}>+</button>
          </div></div>
        <label className="mt-3 block text-xs font-bold" htmlFor="fam-notes">Private note (only hosts see this)</label>
        <input id="fam-notes" className={`${input} mt-1`} value={f.notes} onChange={e => setF({ ...f, notes: e.target.value })} placeholder="e.g. Papa’s college friend" />
        <div className="mt-4 grid grid-cols-2 gap-2"><Btn type="submit" disabled={busy || !f.events.length}>{busy ? 'Saving…' : 'Save'}</Btn><Btn variant="ghost" onClick={() => onDone(false)}>Cancel</Btn></div>
      </Card>
    </motion.form>
  )
}

function ImportBox({ hostKey, onDone }: { hostKey: string; onDone: (n: number) => void }) {
  const toast = useToast()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const rows = text.split('\n').map(l => l.split(/\t|,/).map(c => c.trim())).filter(c => c[0]).map(([name, side, phone, max, days]) => ({
    display_name: name,
    side: /bride|shrishti/i.test(side ?? '') ? 'bride' : /groom|hetansh/i.test(side ?? '') ? 'groom' : 'both',
    phone: phone ?? '',
    max_guests: Number(max) || 4,
    events: /^(29|wedding)$/i.test(days ?? '') ? ['wedding'] : /^(28|day0|mehendi)$/i.test(days ?? '') ? ['day0'] : ['day0', 'wedding'],
  }))
  async function run() {
    setBusy(true)
    const { data, error } = await sb.rpc('host_import_families', { p_key: hostKey, p_rows: rows })
    setBusy(false)
    if (error) return toast(error.message.includes('Too many') ? 'Max 600 rows at once' : 'Import failed, check the format')
    onDone(Number(data))
  }
  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
      <Card>
        <Eyebrow>Bulk add from Excel / Google Sheets</Eyebrow>
        <p className="mt-2 text-sm text-muted">Paste rows with columns: <b>Name, Side, Phone, Max guests, Days</b>. Side = groom / bride / both. Days = 28, 29 or both. Only Name is required.</p>
        <textarea className={`${input} mt-3 h-36 font-mono text-xs`} value={text} onChange={e => setText(e.target.value)}
          placeholder={'Shah Kaka & family, groom, 9820000000, 4, both\nMehta Masi, bride, 9819000000, 2, 29'} />
        {rows.length > 0 && (
          <div className="mt-2 max-h-40 overflow-auto rounded-xl bg-cream p-2 text-xs">
            {rows.slice(0, 8).map((r, i) => <p key={i}><b>{r.display_name}</b> · {r.side} · {r.phone || 'no phone'} · {r.max_guests} · {r.events.join('+')}</p>)}
            {rows.length > 8 && <p className="text-muted">…and {rows.length - 8} more</p>}
          </div>
        )}
        <div className="mt-3 grid grid-cols-2 gap-2"><Btn onClick={run} disabled={busy || !rows.length}>{busy ? 'Adding…' : `Add ${rows.length} families`}</Btn><Btn variant="ghost" onClick={() => onDone(0)}>Cancel</Btn></div>
      </Card>
    </motion.div>
  )
}

type HostTravel = { id: string; traveller: string; people: number; from_city: string | null; mode: string; ref: string | null; arrive_date: string; arrive_time: string | null; depart_date: string | null; staying_at: string | null; need_pickup: boolean; share_cab: boolean; family: string; family_phone: string | null }
const MODE_ICON: Record<string, string> = { flight: '✈️', train: '🚆', car: '🚗', bus: '🚌', local: '🏠' }

function TravelHost({ hostKey }: { hostKey: string }) {
  const [rows, setRows] = useState<HostTravel[] | null>(null)
  const [pickupsOnly, setPickupsOnly] = useState(false)
  useEffect(() => { sb.rpc('host_travel', { p_key: hostKey }).then(({ data }) => setRows((data ?? []) as HostTravel[])) }, [hostKey])
  if (!rows) return null
  const shown = rows.filter(r => !pickupsOnly || r.need_pickup)
  const pickups = rows.filter(r => r.need_pickup)
  const people = rows.reduce((a, r) => a + r.people, 0)
  const byDay: Record<string, HostTravel[]> = {}
  shown.forEach(r => (byDay[r.arrive_date] ||= []).push(r))
  return (
    <Card>
      <div className="flex items-baseline justify-between"><Eyebrow>Travel desk</Eyebrow><span className="text-xs text-muted">{rows.length} plans · {people} people · {pickups.length} pickups</span></div>
      <div className="mt-3 flex gap-2">
        {[false, true].map(v => <button key={String(v)} onClick={() => setPickupsOnly(v)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${pickupsOnly === v ? 'border-action bg-action text-on-action' : 'border-line'}`}>{v ? `Pickups · ${pickups.length}` : `All arrivals · ${rows.length}`}</button>)}
      </div>
      {!shown.length && <p className="mt-3 text-center text-sm text-muted">No travel plans yet. They’ll appear here once Phase 2 unlocks.</p>}
      <div className="mt-3 space-y-3">
        {Object.entries(byDay).sort(([a], [b]) => a.localeCompare(b)).map(([day, list]) => (
          <div key={day}>
            <p className="text-xs font-extrabold uppercase tracking-widest text-gold-deep">{new Date(day + 'T00:00:00+05:30').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
            <ul className="mt-1 divide-y divide-line text-sm">{list.map(r => (
              <li key={r.id} className="py-2">
                <b>{r.arrive_time || '—'}</b> {MODE_ICON[r.mode]} <b>{r.traveller}</b>{r.people > 1 ? ` +${r.people - 1}` : ''} <span className="text-muted">({r.family})</span>
                {r.need_pickup && <span className="ml-1 rounded-full bg-action/15 px-2 py-0.5 text-[10.5px] font-extrabold text-action">PICKUP</span>}
                <p className="text-xs text-muted">{[r.from_city && `from ${r.from_city}`, r.ref, r.staying_at && `stay: ${r.staying_at}`, r.depart_date && `leaves ${fmt(r.depart_date)}`, r.family_phone && `📞 ${r.family_phone}`].filter(Boolean).join(' · ')}</p>
              </li>))}</ul>
          </div>
        ))}
      </div>
    </Card>
  )
}

function CapsuleHost({ hostKey }: { hostKey: string }) {
  const [d, setD] = useState<{ count: number; unlocks_at: string; letters: { author: string; body: string; created_at: string }[] | null } | null>(null)
  useEffect(() => { sb.rpc('capsule_open', { p_key: hostKey }).then(({ data }) => setD(data)) }, [hostKey])
  if (!d) return null
  const days = Math.ceil((new Date(d.unlocks_at).getTime() - Date.now()) / 864e5)
  return (
    <Card>
      <Eyebrow>💌 Time capsule</Eyebrow>
      <p className="mt-1 font-display text-3xl font-bold text-palm tabular-nums">{d.count} <span className="text-base text-muted">letters sealed</span></p>
      {d.letters ? (
        <ul className="mt-3 space-y-2">{d.letters.map((l, i) => <li key={i} className="rounded-xl bg-cream p-3"><p className="text-xs font-bold text-gold-deep">{l.author}</p><p className="mt-1 whitespace-pre-line font-hand text-xl leading-snug">{l.body}</p></li>)}</ul>
      ) : <p className="mt-1 text-sm text-muted">Sealed by the database until 29 May 2028 ({days} days). Not even this console can read them before then. 🔒</p>}
    </Card>
  )
}

/** Limited console for wedding-day helpers: check-in, pickups, ritual tracker. */
function CoordinatorConsole({ hostKey, signOut }: { hostKey: string; signOut: () => void }) {
  const [fams, setFams] = useState<Family[] | null>(null)
  const load = useCallback(() => sb.rpc('staff_families', { p_key: hostKey }).then(({ data, error }) => { if (error) signOut(); else setFams(data as Family[]) }), [hostKey, signOut])
  useEffect(() => { load() }, [load])
  return (
    <div className="space-y-5 pt-6">
      <div className="flex items-start justify-between gap-3">
        <div><Eyebrow>Coordinator console</Eyebrow><H2>Thank you for helping! 🙌</H2></div>
        <div className="flex shrink-0 gap-1.5"><Btn variant="ghost" className="!px-3 !py-2 text-xs" onClick={() => load()}>↻ Refresh</Btn><Btn variant="ghost" className="!px-3 !py-2 text-xs" onClick={signOut}>Sign out</Btn></div>
      </div>
      {fams ? <Checkins hostKey={hostKey} families={fams} /> : <p className="text-center text-sm text-muted">Loading…</p>}
      <StatusControl hostKey={hostKey} allowPush={false} />
      <TravelHost hostKey={hostKey} />
    </div>
  )
}
