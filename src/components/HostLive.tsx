import QRCode from 'qrcode'
import { useEffect, useState, type FormEvent } from 'react'
import { ALBUMS, DAYS, SITE_URL, STATUS_PRESETS } from '../config'
import { photoUrl } from '../lib/guest'
import { fetchStatus, usePoll, type Announcement } from '../lib/live'
import { sb } from '../lib/supabase'
import { sendPush } from '../lib/push'
import { Btn, Card, Eyebrow, useToast } from './ui'

type Fam = { id: string; display_name: string; archived: boolean; rsvp: { events: Record<string, { coming: boolean; count: number }> } | null }
const input = 'w-full rounded-xl border border-line bg-white px-3 py-2.5 text-[15px] outline-none focus:border-action'

/** Wedding-week controls for the host console. */
export function HostLive({ hostKey, families }: { hostKey: string; families: Fam[] }) {
  return (
    <>
      <Coordinators hostKey={hostKey} />
      <Announce hostKey={hostKey} />
      <SongRequests hostKey={hostKey} />
      <StatusControl hostKey={hostKey} />
      <Checkins hostKey={hostKey} families={families} />
      <PhotoModeration hostKey={hostKey} />
      <ChatModeration hostKey={hostKey} />
      <Card className="night text-center text-cream">
        <Eyebrow className="text-gold">Projector wall</Eyebrow>
        <p className="mt-1 text-sm text-white/75">Open on the venue laptop (this browser is already signed in). Double-click for full screen.</p>
        <Btn variant="gold" href="#/wall" className="mt-3">Open the wall 📽️</Btn>
      </Card>
    </>
  )
}

/** Clipboard with a plain answer either way. */
function useCopy() {
  const toast = useToast()
  return async (text: string, done: string) => { try { await navigator.clipboard.writeText(text); toast(done) } catch { toast('Could not copy on this browser') } }
}
/** WhatsApp formatting: *bold* title, details, then the app link. */
const forWhatsApp = (a: Announcement) => [`*${a.title.trim()}*`, a.body?.trim(), `Everything in the wedding app: ${SITE_URL}`].filter(Boolean).join('\n\n')

type SongRow = { id: string; title: string; name: string; family: string; votes: number }
function SongRequests({ hostKey }: { hostKey: string }) {
  const toast = useToast(), copy = useCopy()
  const [nonce, setNonce] = useState(0)
  const songs = usePoll(async () => { const r = await sb.rpc('host_songs', { p_key: hostKey }); if (r.error) throw r.error; return (r.data ?? []) as SongRow[] }, 60000, [nonce])
  const hide = async (id: string) => { const { error } = await sb.rpc('host_song_hide', { p_key: hostKey, p_id: id }); if (error) return toast('Could not hide that'); setNonce(n => n + 1) }
  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>🎧 DJ Night songs ({songs?.length ?? '…'})</Eyebrow>
        {!!songs?.length && <Btn variant="ghost" onClick={() => copy(['DJ Night, 28 May: most wanted first', ...songs.map((s, i) => `${i + 1}. ${s.title} (${s.votes})`)].join('\n'), 'List copied, paste it to the DJ')}>Copy for the DJ</Btn>}
      </div>
      {songs && !songs.length && <p className="mt-2 text-sm text-muted">No requests yet. Guests add them from DJ Night songs.</p>}
      <ul className="mt-2 max-h-96 divide-y divide-line overflow-y-auto text-sm">
        {(songs ?? []).map(s => (
          <li key={s.id} className="flex items-center justify-between gap-2 py-2">
            <span className="min-w-0"><b className="break-words">{s.title}</b><br /><span className="text-xs text-muted">{s.votes} {s.votes === 1 ? 'vote' : 'votes'}, {s.name} ({s.family})</span></span>
            <button className="min-h-10 shrink-0 rounded-full border border-line px-3 text-xs font-bold text-muted" onClick={() => hide(s.id)}>Hide</button>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function Announce({ hostKey }: { hostKey: string }) {
  const toast = useToast(), copy = useCopy()
  const [title, setTitle] = useState(''), [body, setBody] = useState(''), [pinned, setPinned] = useState(false), [push, setPush] = useState(true)
  const [nonce, setNonce] = useState(0)
  const stats = usePoll(async () => (await sb.rpc('host_push_stats', { p_key: hostKey })).data as { active: number; recent: { title: string; sent: number; failed: number; created_at: string }[] }, 60000, [nonce])
  const list = usePoll(async () => ((await sb.rpc('announcements_list')).data ?? []) as Announcement[], 60000, [nonce])
  async function post(e: FormEvent) {
    e.preventDefault()
    const { error } = await sb.rpc('host_announce', { p_key: hostKey, p_title: title, p_body: body, p_pinned: pinned })
    if (error) return toast('Could not post, add a title')
    let pushed = ''
    if (push) { try { const r = await sendPush(hostKey, title, body); pushed = ` · 🔔 sent to ${r.sent} phone${r.sent === 1 ? '' : 's'}` } catch { pushed = ' · 🔔 push failed' } }
    setTitle(''); setBody(''); setPinned(false); setNonce(n => n + 1); toast('Posted 📣' + pushed)
  }
  const set = async (id: string, p: { pinned?: boolean; hidden?: boolean }) => {
    await sb.rpc('host_announcement_set', { p_key: hostKey, p_id: id, p_pinned: p.pinned ?? null, p_hidden: p.hidden ?? null }); setNonce(n => n + 1)
  }
  return (
    <Card>
      <Eyebrow>📣 Announcements</Eyebrow>
      <form onSubmit={post} className="mt-3 space-y-2">
        <input id="ann-title" className={input} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Baraat leaves in 15 minutes!" maxLength={140} />
        <textarea id="ann-body" className={`${input} h-20`} value={body} onChange={e => setBody(e.target.value)} placeholder="Details (optional)" maxLength={2000} />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="size-4 accent-action" checked={pinned} onChange={e => setPinned(e.target.checked)} /> Pin to top</label>
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="size-4 accent-action" checked={push} onChange={e => setPush(e.target.checked)} /> 🔔 Also send to phones ({stats?.active ?? '…'} subscribed)</label>
          </div>
          <Btn type="submit" disabled={!title.trim()}>Post</Btn></div>
      </form>
      {!!stats?.recent?.length && <p className="mt-2 text-xs text-muted">Last push: “{stats.recent[0].title}” → {stats.recent[0].sent} delivered{stats.recent[0].failed ? `, ${stats.recent[0].failed} failed` : ''}</p>}
      <button type="button" className="mt-2 py-2 text-xs font-bold text-action underline" onClick={async () => { try { const r = await sendPush(hostKey, 'Test alert from Hetansh & Shrishti 🔔', 'If you see this, alerts work!'); toast(`Test sent to ${r.sent} phone(s)`); setNonce(n => n + 1) } catch { toast('Test push failed') } }}>Send a test alert to all subscribed phones</button>
      <ul className="mt-3 divide-y divide-line text-sm">
        {(list ?? []).slice(0, 8).map(a => (
          <li key={a.id} className="space-y-2 py-3">
            <span className="block"><b>{a.pinned ? '📌 ' : ''}{a.title}</b><br /><span className="text-xs text-muted">{new Date(a.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</span></span>
            <span className="flex flex-wrap gap-1.5">
              <button className="rounded-full border border-palm px-3 py-1.5 text-xs font-bold text-palm" onClick={() => copy(forWhatsApp(a), 'Copied, now paste it in WhatsApp')}>Copy for WhatsApp</button>
              <button className="rounded-full border border-line px-3 py-1.5 text-xs font-bold" onClick={() => set(a.id, { pinned: !a.pinned })}>{a.pinned ? 'Unpin' : 'Pin'}</button>
              <button className="rounded-full border border-line px-3 py-1.5 text-xs font-bold text-muted" onClick={() => set(a.id, { hidden: true })}>Hide</button>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export function StatusControl({ hostKey, allowPush = true }: { hostKey: string; allowPush?: boolean }) {
  const toast = useToast()
  const [nonce, setNonce] = useState(0)
  const status = usePoll(fetchStatus, 30000, [nonce])
  const [text, setText] = useState(''), [sub, setSub] = useState(''), [push, setPush] = useState(false)
  const save = async (t: string, s: string) => {
    const { error } = await sb.rpc('host_set_status', { p_key: hostKey, p_text: t, p_sub: s })
    if (error) return toast('Could not update')
    let pushed = ''
    if (push) { try { const r = await sendPush(hostKey, t, s, './#/live'); pushed = ` · 🔔 ${r.sent} phones` } catch { pushed = ' · push failed' } }
    setNonce(n => n + 1); toast(`Now showing: ${t}${pushed}`)
  }
  return (
    <Card>
      <Eyebrow>📡 Happening now (ritual tracker)</Eyebrow>
      <p className="mt-1 text-sm">Currently: <b>{status?.text ?? 'nothing set'}</b>{status?.sub ? ` · ${status.sub}` : ''}</p>
      {allowPush && <label className="mt-2 flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="size-4 accent-action" checked={push} onChange={e => setPush(e.target.checked)} /> 🔔 Also send each change to phones</label>}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {STATUS_PRESETS.map(([t, s]) => <button key={t} onClick={() => save(t, s)} className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-bold">{t}</button>)}
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
        <div className="space-y-2"><input id="st-text" className={input} value={text} onChange={e => setText(e.target.value)} placeholder="Custom: e.g. Couple dance!" />
          <input id="st-sub" className={input} value={sub} onChange={e => setSub(e.target.value)} placeholder="Small line under it (optional)" /></div>
        <Btn onClick={() => text.trim() && save(text, sub)} className="self-start">Set</Btn>
      </div>
    </Card>
  )
}

export function Checkins({ hostKey, families }: { hostKey: string; families: Fam[] }) {
  const toast = useToast()
  const [day, setDay] = useState<string>(DAYS[DAYS.length - 1].id)
  const [nonce, setNonce] = useState(0)
  const [qr, setQr] = useState<string>('')
  const data = usePoll(async () => (await sb.rpc('host_checkins', { p_key: hostKey })).data as { codes: Record<string, string>; rows: { family_id: string; event_id: string; people: number }[] }, 15000, [nonce])
  const link = data ? `${SITE_URL}#/checkin/${day}/${data.codes?.[day]}` : ''
  useEffect(() => { if (link) QRCode.toDataURL(link, { width: 480, margin: 2, color: { dark: '#12382f', light: '#fffefb' } }).then(setQr) }, [link])
  const arrived = new Map((data?.rows ?? []).filter(r => r.event_id === day).map(r => [r.family_id, r.people]))
  const expected = families.filter(f => !f.archived && f.rsvp?.events?.[day]?.coming)
  const heads = [...arrived.values()].reduce((a, b) => a + b, 0)
  const expHeads = expected.reduce((a, f) => a + (f.rsvp!.events[day].count || 0), 0)
  const mark = async (f: Fam, v: boolean) => {
    const { error } = await sb.rpc('host_checkin_set', { p_key: hostKey, p_family: f.id, p_event: day, p_people: f.rsvp?.events?.[day]?.count ?? 1, p_arrived: v })
    if (error) return toast('Could not update'); setNonce(n => n + 1)
  }
  return (
    <Card>
      <Eyebrow>📍 Check-in & arrivals</Eyebrow>
      <div className="mt-2 flex gap-2">{DAYS.map(d => <button key={d.id} onClick={() => setDay(d.id)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${day === d.id ? 'border-action bg-action text-on-action' : 'border-line'}`}>{Number(d.date.slice(8))} May</button>)}</div>
      <p className="mt-3 font-display text-3xl font-bold tabular-nums text-palm">{heads}<span className="text-base text-muted"> / {expHeads} guests arrived</span></p>
      <p className="text-xs text-muted">{arrived.size} of {expected.length} families who said yes</p>
      {qr && (
        <details className="mt-3 rounded-2xl bg-cream p-3">
          <summary className="cursor-pointer text-sm font-bold">Entrance QR code for {Number(DAYS.find(d => d.id === day)!.date.slice(8))} May</summary>
          <img src={qr} alt="Check-in QR code" className="mx-auto mt-3 w-56 rounded-xl" />
          <p className="mt-2 break-all text-center text-[11px] text-muted">{link}</p>
          <p className="mt-1 text-center text-xs text-muted">Long-press the image to save, then print it for the entrance.</p>
        </details>
      )}
      <ul className="mt-3 max-h-80 divide-y divide-line overflow-auto text-sm">
        {expected.map(f => {
          const a = arrived.get(f.id)
          return (
            <li key={f.id} className="flex items-center justify-between gap-2 py-2">
              <span className="min-w-0 truncate">{a ? '✅' : '⏳'} <b>{f.display_name}</b> <span className="text-muted">· {a ?? f.rsvp!.events[day].count} ppl</span></span>
              <button onClick={() => mark(f, !a)} className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs font-bold">{a ? 'Undo' : 'Mark arrived'}</button>
            </li>
          )
        })}
        {!expected.length && <li className="py-3 text-center text-muted">No yes-RSVPs for this day yet.</li>}
      </ul>
    </Card>
  )
}

type HPhoto = { id: string; path: string; album: string; caption: string | null; status: 'visible' | 'removed' | 'hidden'; name: string | null; family: string | null; created_at: string }
function PhotoModeration({ hostKey }: { hostKey: string }) {
  const [nonce, setNonce] = useState(0)
  const [show, setShow] = useState<'visible' | 'removed' | 'hidden'>('visible')
  const photos = usePoll(async () => ((await sb.rpc('host_photos', { p_key: hostKey })).data ?? []) as HPhoto[], 30000, [nonce])
  const set = async (p: HPhoto, status: string | null, album: string | null) => { await sb.rpc('host_photo_set', { p_key: hostKey, p_id: p.id, p_status: status, p_album: album }); setNonce(n => n + 1) }
  const list = (photos ?? []).filter(p => p.status === show)
  const count = (s: string) => (photos ?? []).filter(p => p.status === s).length
  return (
    <Card>
      <Eyebrow>🖼️ Photo moderation</Eyebrow>
      <div className="mt-2 flex gap-2">{(['visible', 'removed', 'hidden'] as const).map(s => (
        <button key={s} onClick={() => setShow(s)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${show === s ? 'border-action bg-action text-on-action' : 'border-line'}`}>
          {s === 'visible' ? 'Live' : s === 'removed' ? 'Removed by guest' : 'Hidden by you'} · {count(s)}</button>))}</div>
      <div className="mt-3 grid max-h-[28rem] grid-cols-2 gap-2 overflow-auto">
        {list.map(p => (
          <div key={p.id} className="overflow-hidden rounded-xl border border-line bg-cream">
            <img src={photoUrl(p.path)} alt="" loading="lazy" className="aspect-square w-full object-cover" />
            <div className="space-y-1 p-1.5 text-[11px]">
              <p className="truncate"><b>{p.name ?? '—'}</b> · {p.family}</p>
              <select aria-label="Album" value={p.album} onChange={e => set(p, null, e.target.value)} className="w-full rounded-md border border-line bg-white px-1 py-1">{ALBUMS.map(a => <option key={a}>{a}</option>)}</select>
              {p.status === 'visible' ? <button onClick={() => set(p, 'hidden', null)} className="w-full rounded-md border border-line py-1 font-bold">Hide</button>
                : <button onClick={() => set(p, 'visible', null)} className="w-full rounded-md border border-line py-1 font-bold">Restore</button>}
            </div>
          </div>
        ))}
      </div>
      {photos && !list.length && <p className="py-3 text-center text-sm text-muted">Nothing here.</p>}
    </Card>
  )
}

type HMsg = { id: string; channel: string; body: string; hidden: boolean; created_at: string; name: string; family: string }
function ChatModeration({ hostKey }: { hostKey: string }) {
  const [nonce, setNonce] = useState(0)
  const msgs = usePoll(async () => ((await sb.rpc('host_chat_recent', { p_key: hostKey })).data ?? []) as HMsg[], 30000, [nonce])
  const toggle = async (m: HMsg) => { await sb.rpc('host_chat_hide', { p_key: hostKey, p_id: m.id, p_hidden: !m.hidden }); setNonce(n => n + 1) }
  return (
    <Card>
      <Eyebrow>💬 Recent chat</Eyebrow>
      <ul className="mt-2 max-h-72 divide-y divide-line overflow-auto text-sm">
        {(msgs ?? []).map(m => (
          <li key={m.id} className={`flex items-start justify-between gap-2 py-2 ${m.hidden ? 'opacity-50' : ''}`}>
            <span className="min-w-0"><b>{m.name}</b> <span className="text-xs text-muted">#{m.channel}</span><br /><span className="break-words">{m.body}</span></span>
            <button onClick={() => toggle(m)} className="shrink-0 rounded-full border border-line px-3 py-1.5 text-xs font-bold">{m.hidden ? 'Show' : 'Hide'}</button>
          </li>
        ))}
        {msgs && !msgs.length && <li className="py-3 text-center text-muted">No messages yet.</li>}
      </ul>
    </Card>
  )
}

type Coord = { id: number; label: string; role: 'coordinator' | 'revoked'; created_at: string }
function Coordinators({ hostKey }: { hostKey: string }) {
  const toast = useToast()
  const [nonce, setNonce] = useState(0)
  const [name, setName] = useState('')
  const [fresh, setFresh] = useState<{ name: string; key: string } | null>(null)
  const list = usePoll(async () => ((await sb.rpc('host_list_coordinators', { p_key: hostKey })).data ?? []) as Coord[], 120000, [nonce])
  async function create(e: FormEvent) {
    e.preventDefault()
    const { data, error } = await sb.rpc('host_create_coordinator', { p_key: hostKey, p_label: name })
    if (error) return toast('Could not create, add a name')
    setFresh({ name, key: data as string }); setName(''); setNonce(n => n + 1)
  }
  const revoke = async (c: Coord) => { await sb.rpc('host_revoke_coordinator', { p_key: hostKey, p_id: c.id }); setNonce(n => n + 1); toast(`${c.label}’s key no longer works`) }
  const share = fresh ? `Hi ${fresh.name}! You’re a wedding-day coordinator 🙌\nOpen: ${SITE_URL}#/host\nYour key: ${fresh.key}\n(Please don’t share it.)` : ''
  return (
    <Card>
      <Eyebrow>🧑‍🤝‍🧑 Coordinators</Eyebrow>
      <p className="mt-1 text-sm text-muted">Helpers get a limited console: check-in, pickups and the ritual tracker. No guest list, RSVPs, phone alerts or moderation.</p>
      <form onSubmit={create} className="mt-3 flex gap-2">
        <input id="coord-name" className={`${input} min-w-0 flex-1`} value={name} onChange={e => setName(e.target.value)} placeholder="Helper’s name, e.g. Dipti" maxLength={60} />
        <Btn type="submit" disabled={!name.trim()}>Create key</Btn>
      </form>
      {fresh && (
        <div className="mt-3 rounded-2xl border border-gold bg-cream p-3 text-sm">
          <p className="font-bold">Key for {fresh.name} (shown only once):</p>
          <p className="mt-1 select-all break-all rounded-lg bg-white px-2 py-1.5 font-mono text-xs">{fresh.key}</p>
          <div className="mt-2 flex gap-2">
            <a className="rounded-full bg-[#25a35a] px-3 py-1.5 text-xs font-bold text-white" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(share)}`}>Send on WhatsApp</a>
            <button className="rounded-full border border-line px-3 py-1.5 text-xs font-bold" onClick={() => setFresh(null)}>Done</button>
          </div>
        </div>
      )}
      <ul className="mt-3 divide-y divide-line text-sm">
        {(list ?? []).map(c => (
          <li key={c.id} className={`flex items-center justify-between py-2 ${c.role === 'revoked' ? 'opacity-50' : ''}`}>
            <span><b>{c.label}</b> <span className="text-xs text-muted">· {c.role === 'revoked' ? 'revoked' : 'active'}</span></span>
            {c.role === 'coordinator' && <button onClick={() => revoke(c)} className="rounded-full border border-line px-3 py-1.5 text-xs font-bold">Revoke</button>}
          </li>
        ))}
        {list && !list.length && <li className="py-2 text-muted">No coordinators yet.</li>}
      </ul>
    </Card>
  )
}
