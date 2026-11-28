import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import { DAYS } from '../config'
import { Hetansh, Shrishti } from '../components/Characters'
import { Btn, Card, Eyebrow, H2, useToast } from '../components/ui'
import { AddToCalendar } from '../components/AddToCalendar'
import { PushToggle } from '../components/PushToggle'
import { getInvite, sb, type Invite } from '../lib/supabase'

const DIETS = ['Regular veg', 'Jain', 'No onion-garlic', 'Swaminarayan', 'Other (tell us below)']
const FROM = ['Mumbai', 'Elsewhere in India', 'Abroad']
const input = 'w-full rounded-xl border border-line bg-white px-3 py-3 text-[15px] outline-none focus:border-rani'
const label = 'mb-1 mt-4 block text-xs font-bold tracking-wide text-ink-soft'

export default function Rsvp() {
  const { code } = useParams()
  const toast = useToast()
  const [invite, setInvite] = useState<Invite | null>(null)
  const [loading, setLoading] = useState(!!code)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [f, setF] = useState({
    name: '', phone: '', dietary: DIETS[0], coming_from: FROM[0], message: '', song: '',
    events: Object.fromEntries(DAYS.map(d => [d.id, { coming: true, count: 2 }])) as Record<string, { coming: boolean; count: number }>,
  })

  useEffect(() => {
    if (!code) return
    localStorage.setItem('hs-invite', code)
    getInvite(code).then(inv => {
      setInvite(inv)
      if (inv?.rsvp) setF(p => ({ ...p, ...inv.rsvp, phone: inv.rsvp!.phone ?? '', message: inv.rsvp!.message ?? '', song: inv.rsvp!.song ?? '',
        dietary: inv.rsvp!.dietary ?? DIETS[0], coming_from: inv.rsvp!.coming_from ?? FROM[0], events: { ...p.events, ...inv.rsvp!.events } }))
    }).catch(() => toast('Could not load your invite — you can still RSVP below')).finally(() => setLoading(false))
  }, [code, toast])

  const days = invite ? DAYS.filter(d => invite.events.includes(d.id)) : DAYS
  const max = invite?.max_guests ?? 10
  const anyYes = days.some(d => f.events[d.id]?.coming)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setSending(true)
    const events = Object.fromEntries(days.map(d => [d.id, f.events[d.id]]))
    const { error } = await sb.rpc('submit_rsvp', {
      p_code: code ?? '', p_name: f.name, p_phone: f.phone, p_events: events, p_dietary: f.dietary,
      p_coming_from: f.coming_from, p_message: f.message, p_song: f.song,
    })
    setSending(false)
    if (error) return toast(error.message.includes('name') ? 'Please add your name 🙏' : 'Something went wrong — please try again')
    setDone(true)
    navigator.vibrate?.([20, 40, 20])
    if (anyYes) {
      const colors = ['#d42a6b', '#c9a227', '#f2a93b', '#fbf6ee']
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors })
      setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 }, colors }), 250)
      setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 }, colors }), 400)
    }
  }

  if (loading) return <p className="pt-20 text-center font-hand text-2xl text-rani">Finding your invite…</p>

  return (
    <div className="space-y-5 pt-6">
      <div>
        <Eyebrow>RSVP</Eyebrow>
        <H2>{invite ? <>Kem cho, {invite.display_name}! 🙏</> : 'Will you be there?'}</H2>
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
              {anyYes && <AddToCalendar dark className="mt-4 w-full" label="📅 Save the dates to my calendar" />}
              {anyYes && <div className="mt-3 text-left"><PushToggle dark /></div>}
              <div className="mt-3 flex justify-center gap-2">
                <Btn variant="gold" href="#/capsule">Write us a letter 💌</Btn>
                <Btn variant="ghost" href="#/pureblood">Pureblood test 🧪</Btn>
                <Btn variant="ghost" onClick={() => setDone(false)}>Edit</Btn>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -10 }}>
            <Card>
              <label className={label} htmlFor="name">Your name</label>
              <input id="name" required maxLength={120} className={input} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="e.g. Dipti Shah" />
              <label className={label} htmlFor="phone">WhatsApp number</label>
              <input id="phone" inputMode="tel" maxLength={20} className={input} value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="For day-of updates" />

              {days.map(d => {
                const ev = f.events[d.id]
                return (
                  <div key={d.id} className="mt-5 rounded-2xl bg-cream p-3">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-rani">{d.label}</p>
                    <p className="font-bold">{d.title} {d.tentative && <span className="text-[10px] text-muted">(tentative)</span>}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[true, false].map(v => (
                        <motion.button type="button" key={String(v)} whileTap={{ scale: 0.95 }}
                          onClick={() => setF({ ...f, events: { ...f.events, [d.id]: { ...ev, coming: v } } })}
                          className={`rounded-xl border py-2.5 text-sm font-bold transition ${ev.coming === v ? (v ? 'border-rani bg-rani text-white' : 'border-ink bg-ink text-white') : 'border-line bg-paper text-ink-soft'}`}>
                          {v ? '🎉 Joyfully yes' : '😢 Sadly no'}
                        </motion.button>
                      ))}
                    </div>
                    {ev.coming && (
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-semibold">How many of you?</span>
                        <div className="flex items-center gap-3">
                          <button type="button" aria-label="Fewer" className="size-9 rounded-full border border-line bg-paper text-lg font-bold" onClick={() => setF({ ...f, events: { ...f.events, [d.id]: { ...ev, count: Math.max(1, ev.count - 1) } } })}>−</button>
                          <motion.b key={ev.count} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="w-6 text-center font-display text-2xl">{ev.count}</motion.b>
                          <button type="button" aria-label="More" className="size-9 rounded-full border border-line bg-paper text-lg font-bold" onClick={() => setF({ ...f, events: { ...f.events, [d.id]: { ...ev, count: Math.min(max, ev.count + 1) } } })}>+</button>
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
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold ${f.dietary === d ? 'border-rani bg-rani text-white' : 'border-line bg-paper'}`}>{d}</button>
                ))}
              </div>
              <label className={label}>Travelling from</label>
              <div className="flex flex-wrap gap-2">
                {FROM.map(d => (
                  <button type="button" key={d} onClick={() => setF({ ...f, coming_from: d })}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold ${f.coming_from === d ? 'border-plum bg-plum text-white' : 'border-line bg-paper'}`}>{d}</button>
                ))}
              </div>
              <label className={label} htmlFor="song">A song you’d love to hear during our pheras 🎶</label>
              <input id="song" maxLength={200} className={input} value={f.song} onChange={e => setF({ ...f, song: e.target.value })} placeholder="Something soulful… or surprise us" />
              <label className={label} htmlFor="msg">A note for Hetansh & Shrishti</label>
              <textarea id="msg" maxLength={1000} rows={3} className={input} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} placeholder="Wishes, advice, embarrassing stories…" />

              <Btn type="submit" disabled={sending} className="mt-5 w-full py-4 text-base">{sending ? 'Sending…' : invite?.rsvp ? 'Update my RSVP' : 'Send RSVP 💌'}</Btn>
            </Card>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
