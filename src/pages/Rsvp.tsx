import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { DAYS } from '../config'
import { Hetansh, Shrishti } from '../components/Characters'
import { Btn, Card, H2, useToast } from '../components/ui'
import { AddToCalendar } from '../components/AddToCalendar'
import { PushToggle } from '../components/PushToggle'
import { getInvite, sb, type Invite } from '../lib/supabase'
import { clientId, forgetInvite, inviteCode, isMine, saveReplied } from '../lib/guest'
import { isStandalone, openInstall } from '../lib/install'

type DayAnswer = { coming: boolean | null; count: number | null }
type Form = { side: string; name: string; phone: string; dietary: string; coming_from: string; message: string; song: string; events: Record<string, DayAnswer> }

const DIETS = ['Regular veg', 'Jain', 'No onion-garlic', 'Swaminarayan', 'Other (tell us below)']
const SIDES = [['groom', 'Hetansh'], ['bride', 'Shrishti'], ['both', 'Both']] as const
const FROM = ['Mumbai', 'Elsewhere in India', 'Abroad']
const input = 'w-full rounded-xl border border-line bg-paper px-3 py-3 text-[15px]'
const label = 'mb-1 mt-4 block text-xs font-bold tracking-wide text-ink-soft'

export default function Rsvp() {
  // Everyone opens the same link. The first reply gives this phone its own code; after that the form edits that reply.
  const code = inviteCode() || undefined
  const [, recheck] = useState(0)
  const toast = useToast()
  const [invite, setInvite] = useState<Invite | null>(null)
  const [loading, setLoading] = useState(!!code)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  // Nothing is pre-answered: every day starts blank so a "yes" is always the guest's own choice.
  const draftKey = `hs-rsvp-draft-${code ?? 'open'}`
  const [f, setF] = useState<Form>(() => {
    const blank: Form = { side: '', name: '', phone: '', dietary: DIETS[0], coming_from: FROM[0], message: '', song: '',
      events: Object.fromEntries(DAYS.map(d => [d.id, { coming: null, count: null }])) }
    try { const d = JSON.parse(localStorage.getItem(draftKey) ?? 'null'); return d ? { ...blank, ...d, events: { ...blank.events, ...d.events } } : blank } catch { return blank }
  })
  const [error, setError] = useState('')
  const errorRef = useRef<HTMLParagraphElement>(null)
  // Keep a draft on the phone, so switching to WhatsApp mid-form loses nothing.
  // Only once the guest has actually changed something, so an earlier reply still loads.
  const base = useRef<string | null>(null)
  useEffect(() => { if (!loading && base.current === null) base.current = JSON.stringify(f) }, [loading, f])
  useEffect(() => {
    if (done || loading || base.current === null) return
    const now = JSON.stringify(f)
    if (now !== base.current) localStorage.setItem(draftKey, now)
  }, [f, draftKey, done, loading])

  useEffect(() => {
    if (!code) return
    getInvite(code).then(inv => {
      setInvite(inv)
      if (inv?.rsvp && !localStorage.getItem(`hs-rsvp-draft-${code}`)) setF(p => ({ ...p, ...inv.rsvp, phone: inv.rsvp!.phone ?? '', message: inv.rsvp!.message ?? '', song: inv.rsvp!.song ?? '',
        dietary: inv.rsvp!.dietary ?? DIETS[0], coming_from: inv.rsvp!.coming_from ?? FROM[0], events: { ...p.events, ...inv.rsvp!.events } }))
    }).catch(() => toast('Could not load your invite — you can still RSVP below')).finally(() => setLoading(false))
  }, [code, toast])

  const days = invite ? DAYS.filter(d => invite.events.includes(d.id)) : DAYS
  const max = invite?.max_guests ?? 10
  const anyYes = days.some(d => f.events[d.id]?.coming)
  const setDay = (id: string, a: DayAnswer) => { setF({ ...f, events: { ...f.events, [id]: a } }); setError('') }

  const fail = (msg: string) => {
    setError(msg)
    requestAnimationFrame(() => errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!code && !f.side) return fail('Please tell us whose guest you are.')
    const unanswered = days.filter(d => f.events[d.id]?.coming == null)
    if (unanswered.length) {
      return fail(`Please tell us yes or no for ${unanswered.map(d => d.title).join(' and ')}.`)
    }
    setSending(true); setError('')
    const events = Object.fromEntries(days.map(d => { const a = f.events[d.id]; return [d.id, { coming: !!a.coming, count: a.coming ? a.count ?? 1 : 0 }] }))
    const reply = { p_name: f.name, p_phone: f.phone, p_events: events, p_dietary: f.dietary, p_coming_from: f.coming_from, p_message: f.message, p_song: f.song }
    const { data, error } = code ? await sb.rpc('submit_rsvp', { p_code: code, ...reply }) : await sb.rpc('rsvp_open', { p_client: clientId(), p_side: f.side, ...reply })
    setSending(false)
    if (error) {
      setError(error.message.includes('name') ? 'Please add your name.'
        : !navigator.onLine ? 'You seem to be offline. Your answers are saved on this phone; tap Send again when you have signal.'
        : 'We couldn’t send that just now. Your answers are saved on this phone; please tap Send again.')
      return
    }
    localStorage.removeItem(draftKey)
    base.current = JSON.stringify(f)
    saveReplied(code ?? (data as string))
    setDone(true)
    navigator.vibrate?.([20, 40, 20])
    if (anyYes) {
      const colors = ['#b83254', '#c9a227', '#f2a93b', '#fbf8f3']
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors })
      setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 }, colors }), 250)
      setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 }, colors }), 400)
    }
  }

  const notMe = () => {
    localStorage.removeItem(draftKey); forgetInvite(); setInvite(null); base.current = null
    setF({ side: '', name: '', phone: '', dietary: DIETS[0], coming_from: FROM[0], message: '', song: '', events: Object.fromEntries(DAYS.map(d => [d.id, { coming: null, count: null }])) })
  }

  if (!loading && !done && invite?.rsvp && !isMine()) return (
    <div className="pt-6">
      <H2>Is this you?</H2>
      <Card className="mt-4 text-center">
        <p className="font-display text-2xl font-bold">{invite.rsvp.name}</p>
        <p className="mt-1 text-sm text-muted">has already replied with this link. If someone forwarded it to you, send your own reply.</p>
        <Btn onClick={notMe} className="mt-5 w-full">No, I’ll send my own reply</Btn>
        <Btn variant="ghost" onClick={() => { saveReplied(code!); recheck(n => n + 1) }} className="mt-2 w-full">Yes, that’s me</Btn>
      </Card>
    </div>
  )
  if (loading) return <p className="pt-20 text-center font-hand text-2xl text-lotus">Finding your invite…</p>

  return (
    <div className="space-y-5 pt-6">
      <div>
        <H2>{invite ? <>Kem cho, {invite.display_name}!</> : 'Will you be there?'}</H2>
        <p className="mt-1 text-sm text-muted">{invite?.rsvp ? 'You’ve already replied — update anything below.' : 'Let us know by 31 March 2027 so we can plan the thalis.'}</p>
      </div>

      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <Card className="night text-center text-cream">
              <div className="mx-auto flex w-60 items-end">
                <Hetansh pose={anyYes ? 'wave' : 'idle'} className="w-1/2" />
                <Shrishti pose={anyYes ? 'wave' : 'idle'} className="w-1/2" flip />
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold">{anyYes ? 'Yay! See you there' : 'We’ll miss you'}</h3>
              <p className="mt-1 text-white/75">{anyYes ? 'Your seat at the feast is reserved. Keep an eye on this app for updates.' : 'Thank you for letting us know. Your blessings mean the world.'}</p>
              {anyYes && <AddToCalendar dark className="mt-4 w-full" label="Save the dates to my calendar" />}
              {anyYes && !isStandalone() && (
                <button onClick={openInstall} className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-3 text-left">
                  <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="size-11 shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1"><span className="block font-bold">Get the app on your phone</span><span className="block text-xs text-white/70">Live updates on the day, works with poor signal</span></span>
                  <span className="shrink-0 rounded-full bg-action text-on-action px-4 py-2 text-sm font-bold">Install</span>
                </button>
              )}
              {anyYes && <div className="mt-3 text-left"><PushToggle dark /></div>}
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <Btn href="#/capsule">Write us a letter</Btn>
                <Btn variant="ghost" href="#/pureblood">Pureblood test</Btn>
                <Btn variant="ghost" onClick={() => setDone(false)}>Edit</Btn>
              </div>
              <p className="mt-4 text-xs text-white/75">Your guest code is <b className="font-mono text-sm text-white">{code}</b>. Use it to open your reply on another phone.</p>
            </Card>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -10 }}>
            <Card>
              <label className={label} htmlFor="name">Your name</label>
              <input id="name" required maxLength={120} className={input} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="e.g. Dipti Shah" />
              <label className={label} htmlFor="phone">WhatsApp number (optional)</label>
              <input id="phone" inputMode="tel" maxLength={20} className={input} value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="For day-of updates" />

              {!code && <>
                <p className={label}>Whose guest are you?</p>
                <div className={`grid grid-cols-3 gap-2 ${error && !f.side ? '-m-1 rounded-2xl p-1 ring-2 ring-lotus' : ''}`}>
                  {SIDES.map(([id, name]) => (
                    <button type="button" key={id} aria-pressed={f.side === id} onClick={() => { setF({ ...f, side: id }); setError('') }}
                      className={`min-h-11 rounded-xl border py-2.5 text-sm font-bold ${f.side === id ? 'border-action bg-action text-on-action' : 'border-line bg-paper text-ink-soft'}`}>{name}</button>
                  ))}
                </div>
              </>}

              {days.map(d => {
                const ev = f.events[d.id]
                return (
                  <div key={d.id} className={`mt-5 border-t border-line pt-4 ${error && ev.coming == null ? '-mx-2 rounded-2xl px-2 pb-2 ring-2 ring-lotus' : ''}`}>
                    <p className="text-sm font-bold text-gold-deep">{d.label}</p>
                    <p className="font-bold">{d.title} {d.tentative && <span className="text-xs font-semibold text-muted">(tentative)</span>}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[true, false].map(v => (
                        <motion.button type="button" key={String(v)} whileTap={{ scale: 0.95 }}
                          aria-pressed={ev.coming === v}
                          onClick={() => setDay(d.id, { coming: v, count: v ? ev.count ?? 1 : ev.count })}
                          className={`min-h-11 rounded-xl border py-2.5 text-sm font-bold transition ${ev.coming === v ? 'border-action bg-action text-on-action' : 'border-line bg-paper text-ink-soft'}`}>
                          {v ? 'Joyfully yes' : 'Sadly no'}
                        </motion.button>
                      ))}
                    </div>
                    {ev.coming && (
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-semibold">How many, including you?</span>
                        <div className="flex items-center gap-3">
                          <button type="button" aria-label="Fewer" className="size-11 rounded-full border border-line bg-paper text-lg font-bold" onClick={() => setDay(d.id, { ...ev, count: Math.max(1, (ev.count ?? 1) - 1) })}>−</button>
                          <motion.b key={ev.count ?? 0} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="w-6 text-center font-display text-2xl">{ev.count}</motion.b>
                          <button type="button" aria-label="More" className="size-11 rounded-full border border-line bg-paper text-lg font-bold" onClick={() => setDay(d.id, { ...ev, count: Math.min(max, (ev.count ?? 1) + 1) })}>+</button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}

              <label className={label}>Food preference</label>
              <div className="flex flex-wrap gap-2">
                {DIETS.map(d => (
                  <button type="button" key={d} onClick={() => setF({ ...f, dietary: d })}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold ${f.dietary === d ? 'border-action bg-action text-on-action' : 'border-line bg-paper'}`}>{d}</button>
                ))}
              </div>
              <label className={label}>Travelling from</label>
              <div className="flex flex-wrap gap-2">
                {FROM.map(d => (
                  <button type="button" key={d} onClick={() => setF({ ...f, coming_from: d })}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold ${f.coming_from === d ? 'border-action bg-action text-on-action' : 'border-line bg-paper'}`}>{d}</button>
                ))}
              </div>
              <label className={label} htmlFor="song">A song for the DJ night (optional)</label>
              <input id="song" maxLength={200} className={input} value={f.song} onChange={e => setF({ ...f, song: e.target.value })} placeholder="Something soulful… or surprise us" />
              <label className={label} htmlFor="msg">A note for Hetansh & Shrishti (optional)</label>
              <textarea id="msg" maxLength={1000} rows={3} className={input} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} placeholder="Wishes, advice, embarrassing stories…" />

              {error && <p ref={errorRef} role="alert" className="mt-5 rounded-xl border border-lotus/40 bg-petal/50 p-3 text-sm font-semibold text-palm">{error}</p>}
              <Btn type="submit" disabled={sending} className="mt-5 w-full py-4 text-base">{sending ? 'Sending…' : invite?.rsvp ? 'Update my RSVP' : 'Send RSVP'}</Btn>
            </Card>
            {!code && <Link to="/code" className="mx-auto mt-3 block w-fit py-3 text-sm font-bold text-palm underline decoration-gold underline-offset-4">Already replied on another phone?</Link>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
