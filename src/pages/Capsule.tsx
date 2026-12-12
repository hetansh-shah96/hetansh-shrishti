import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState, type FormEvent } from 'react'
import { Sparkles, WaxSeal } from '../components/Decor'
import { Btn, Card, Eyebrow, useToast } from '../components/ui'
import { inviteCode } from '../lib/guest'
import { sb } from '../lib/supabase'

const PROMPTS = [
  'Your best advice for our first year of marriage',
  'Where do you think we’ll be on our first anniversary?',
  'A favourite memory with either of us',
  'One thing we must never stop doing',
]
const UNLOCK = new Date('2028-05-29T00:00:00+05:30')

/** Letters to Hetansh & Shrishti, sealed (by the database) until their first anniversary. */
export default function Capsule() {
  const toast = useToast()
  const [author, setAuthor] = useState('')
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [sealed, setSealed] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  const days = Math.ceil((UNLOCK.getTime() - Date.now()) / 864e5)
  useEffect(() => { sb.rpc('capsule_count').then(({ data }) => setCount(Number(data ?? 0))) }, [sealed])

  async function send(e: FormEvent) {
    e.preventDefault(); setBusy(true)
    const { error } = await sb.rpc('capsule_write', { p_code: inviteCode(), p_author: author, p_body: body })
    setBusy(false)
    if (error) return toast(error.message.includes('name') ? 'Please add your name 🙏' : error.message.includes('short') ? 'Write a little more 🙂' : 'Could not seal it, try again')
    navigator.vibrate?.([20, 60, 20]); setSealed(true)
  }

  return (
    <div className="space-y-5 pt-6">
      <Card className="night relative overflow-hidden text-center text-cream">
        <Sparkles count={16} />
        <motion.div className="mx-auto w-fit" animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 3, repeat: Infinity }}><WaxSeal size={80} /></motion.div>
        <Eyebrow className="mt-3 text-gold">Time capsule</Eyebrow>
        <h1 className="mt-1 font-display text-3xl font-bold">A letter for our first anniversary</h1>
        <p className="mx-auto mt-2 max-w-xs text-sm text-white/75">Write to us now. It stays sealed, even from us, until <b>29 May 2028</b>. That’s {days} days away.</p>
        {count !== null && count > 0 && <p className="mt-3 font-hand text-2xl text-petal">{count} letter{count === 1 ? '' : 's'} sealed so far 💌</p>}
      </Card>

      <AnimatePresence mode="wait">
        {sealed ? (
          <motion.div key="done" initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 12 }}>
            <Card className="text-center">
              <motion.div className="mx-auto grid size-24 place-items-center rounded-2xl bg-petal text-5xl" initial={{ y: -40 }} animate={{ y: 0 }} transition={{ type: 'spring', bounce: 0.6 }}>✉️</motion.div>
              <h2 className="mt-3 font-display text-2xl font-bold">Sealed until 29 May 2028</h2>
              <p className="mt-1 text-sm text-muted">Thank you. We’ll open it on our first anniversary.</p>
              <Btn variant="ghost" className="mt-4" onClick={() => { setBody(''); setSealed(false) }}>Write another</Btn>
            </Card>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={send} exit={{ y: -60, opacity: 0, scale: 0.8, rotate: 6 }} transition={{ duration: 0.5 }}>
            <Card>
              <label className="text-xs font-bold" htmlFor="cap-name">From</label>
              <input id="cap-name" required maxLength={80} value={author} onChange={e => setAuthor(e.target.value)} placeholder="e.g. Dipti Shah"
                className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-[15px]" />
              <p className="mt-4 text-xs font-bold">Need an idea?</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {PROMPTS.map(p => <button type="button" key={p} onClick={() => setBody(b => (b ? b + '\n\n' : '') + p + ': ')} className="rounded-full border border-line bg-cream px-3 py-1.5 text-left text-xs font-semibold">{p}</button>)}
              </div>
              <label className="mt-4 block text-xs font-bold" htmlFor="cap-body">Your letter</label>
              <textarea id="cap-body" required maxLength={4000} rows={8} value={body} onChange={e => setBody(e.target.value)} placeholder="Dear Hetansh & Shrishti…"
                className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 font-hand text-xl leading-snug" />
              <p className="mt-1 text-right text-xs text-muted">{body.length}/4000</p>
              <Btn type="submit" disabled={busy} className="mt-2 w-full py-4">{busy ? 'Sealing…' : 'Seal my letter 💌'}</Btn>
              <p className="mt-2 text-center text-xs text-muted">Only Hetansh & Shrishti can read letters, and only from 29 May 2028.</p>
            </Card>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
