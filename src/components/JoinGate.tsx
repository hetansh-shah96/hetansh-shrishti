import { motion } from 'motion/react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { TEAMS, type Team } from '../config'
import { inviteCode, useGuest, type Guest } from '../lib/guest'
import { getInvite } from '../lib/supabase'
import { Btn, Card, Eyebrow, useToast } from './ui'
import { Hetansh, Shrishti } from './Characters'

/** Renders children(guest) once this phone has joined; otherwise asks for a name + team. */
export function JoinGate({ children, why }: { children: (g: Guest) => ReactNode; why: string }) {
  const { guest, join } = useGuest()
  const toast = useToast()
  const [name, setName] = useState('')
  const [team, setTeam] = useState<Team | null>(null)
  const [busy, setBusy] = useState(false)
  const [, setCodeSaved] = useState(false)

  if (guest === undefined) return <p className="pt-20 text-center font-hand text-2xl text-rani">One moment…</p>
  if (guest) return <>{children(guest)}</>
  if (!inviteCode()) return <InviteCodeEntry why={why} onDone={() => setCodeSaved(true)} />

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!team) return toast('Pick a team first 🙂')
    setBusy(true)
    try { await join(name, team); toast(`Welcome to ${TEAMS[team].name}! ${TEAMS[team].emoji}`) }
    catch { toast('Could not join, please check your name and try again') }
    setBusy(false)
  }
  return (
    <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-8">
      <Card className="text-center">
        <Eyebrow>One quick thing</Eyebrow>
        <h2 className="mt-1 font-display text-3xl font-bold">Who’s using this phone?</h2>
        <p className="mt-1 text-sm text-muted">So everyone knows who’s chatting, posting and winning.</p>
        <input id="join-name" required maxLength={60} value={name} onChange={e => setName(e.target.value)} placeholder="Your first name"
          className="mt-4 w-full rounded-xl border border-line bg-white px-3 py-3 text-center text-[15px] outline-none focus:border-rani" />
        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-deep">Pick your side</p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(Object.keys(TEAMS) as Team[]).map(t => (
            <motion.button type="button" key={t} onClick={() => setTeam(t)} whileTap={{ scale: 0.95 }}
              className={`rounded-2xl border-2 p-2 pb-3 transition ${team === t ? 'bg-blush/40' : 'border-line bg-paper'}`} style={team === t ? { borderColor: TEAMS[t].color } : undefined}>
              <div className="mx-auto h-24 w-20 overflow-hidden">{t === 'groom' ? <Hetansh pose={team === t ? 'wave' : 'idle'} /> : <Shrishti pose={team === t ? 'wave' : 'idle'} />}</div>
              <p className="text-sm font-extrabold">{TEAMS[t].emoji} {TEAMS[t].name}</p>
            </motion.button>
          ))}
        </div>
        <Btn type="submit" disabled={busy || !name.trim()} className="mt-5 w-full">{busy ? 'Joining…' : 'Let’s go'}</Btn>
      </Card>
    </motion.form>
  )
}

/** Pull the code out of a pasted invite link (…/#/i/abc123) or take a bare code. */
const parseInviteCode = (text: string) => (/\/i\/([A-Za-z0-9_-]+)/.exec(text)?.[1] ?? text.trim()).toLowerCase()

/**
 * Shown when this phone has no invite yet. Common on iPhone: an app added to the Home Screen
 * starts with empty storage, so it doesn't know the invite link that was opened in Safari.
 */
export function InviteCodeEntry({ why, onDone }: { why: string; onDone: () => void }) {
  const toast = useToast()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  async function save(e: FormEvent) {
    e.preventDefault()
    const code = parseInviteCode(text)
    if (!code) return
    setBusy(true)
    try {
      const inv = await getInvite(code)
      if (!inv) { toast('That code didn’t match. Check the link from WhatsApp 🙂'); setBusy(false); return }
      localStorage.setItem('hs-invite', code)
      toast(`Kem cho, ${inv.display_name}! 🙏`)
      onDone()
    } catch { toast('Could not check the code, please try again') }
    setBusy(false)
  }
  async function paste() {
    try { setText(await navigator.clipboard.readText()) } catch { toast('Long-press the box and tap Paste') }
  }
  return (
    <form onSubmit={save} className="pt-10">
      <Card className="text-center">
        <div className="text-4xl">💌</div>
        <p className="mt-2 font-bold">Add your invite once</p>
        <p className="mt-1 text-sm text-muted">{why} needs your personal invite. Paste the link we sent you on WhatsApp (or just the code at the end of it).</p>
        <div className="mt-4 flex gap-2">
          <input aria-label="Invite link or code" value={text} onChange={e => setText(e.target.value)} placeholder="Invite link or code" autoCapitalize="none" autoCorrect="off"
            className="min-w-0 flex-1 rounded-xl border border-line bg-white px-3 py-3 outline-none focus:border-rani" />
          <button type="button" onClick={paste} className="shrink-0 rounded-xl border border-line px-3 font-bold">Paste</button>
        </div>
        <Btn type="submit" disabled={busy || !text.trim()} className="mt-3 w-full">{busy ? 'Checking…' : 'Continue'}</Btn>
      </Card>
    </form>
  )
}
