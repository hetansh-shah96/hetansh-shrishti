import { motion } from 'motion/react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { TEAMS, type Team } from '../config'
import { inviteCode, isMine, saveReplied, useGuest, type Guest } from '../lib/guest'
import { getInvite } from '../lib/supabase'
import { Btn, Card, H2, useToast } from './ui'
import { Hetansh, Shrishti } from './Characters'
import { Icon } from './Icon'

/** Renders children(guest) once this phone has joined; otherwise asks for a name + team. */
export function JoinGate({ children, why }: { children: (g: Guest) => ReactNode; why: string }) {
  const { guest, join } = useGuest()
  const toast = useToast()
  const [name, setName] = useState('')
  const [team, setTeam] = useState<Team | null>(null)
  const [busy, setBusy] = useState(false)
  const [codeSaved, setCodeSaved] = useState(false)
  // Pre-pick the team from the family's side of the invite: one less decision.
  useEffect(() => {
    const c = inviteCode()
    if (c) getInvite(c).then(inv => { if (!inv) setCodeSaved(v => !v); if (inv?.side === 'groom' || inv?.side === 'bride') setTeam(t => t ?? inv.side as Team) }).catch(() => {})
  }, [codeSaved])

  if (guest === undefined) return <p className="pt-20 text-center font-hand text-2xl text-lotus">One moment…</p>
  if (guest) return <>{children(guest)}</>
  if (!isMine()) return <InviteCodeEntry why={why} onDone={() => setCodeSaved(v => !v)} />

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!team) return toast('Pick a team first 🙂')
    setBusy(true)
    try { await join(name, team); toast(`Welcome to ${TEAMS[team].name}! ${TEAMS[team].emoji}`) }
    catch { toast('Could not join, please check your name and try again') }
    setBusy(false)
  }
  return (
    <motion.form onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-6">
      <H2>{why}</H2>
      <Card className="mt-4 text-center">
        <h3 className="font-display text-2xl font-bold">Who’s using this phone?</h3>
        <p className="mt-1 text-sm text-muted">So everyone knows who’s chatting, posting and winning.</p>
        <input id="join-name" required maxLength={60} value={name} onChange={e => setName(e.target.value)} placeholder="Your first name"
          aria-label="Your first name" className="mt-4 w-full rounded-xl border border-ink/25 bg-paper px-3 py-3 text-center" />
        <p className="mt-5 text-sm font-bold text-palm">Your side{team ? ' (change it if you like)' : ''}</p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(Object.keys(TEAMS) as Team[]).map(t => (
            <motion.button type="button" key={t} onClick={() => setTeam(t)} whileTap={{ scale: 0.95 }}
              className={`rounded-2xl border-2 p-2 pb-3 transition ${team === t ? 'bg-petal/40' : 'border-line bg-paper'}`} style={team === t ? { borderColor: TEAMS[t].color } : undefined}>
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
 * Shown when this phone hasn't replied yet: RSVP first, or bring an earlier reply over with its code.
 * Common on iPhone, where an app added to the Home Screen starts with empty storage.
 */
export function InviteCodeEntry({ why, onDone, title = true, codeOnly = false }: { why: string; onDone: () => void; title?: boolean; codeOnly?: boolean }) {
  const toast = useToast()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(codeOnly)
  async function save(e: FormEvent) {
    e.preventDefault()
    const code = parseInviteCode(text)
    if (!code) return
    setBusy(true)
    try {
      const inv = await getInvite(code)
      if (!inv) { toast('That code didn’t match, please check it'); setBusy(false); return }
      saveReplied(code)
      toast(`Kem cho, ${inv.display_name}! 🙏`)
      onDone()
    } catch { toast('Could not check the code, please try again') }
    setBusy(false)
  }
  return (
    <div className={title ? 'pt-6' : ''}>
      {title && <H2>{why}</H2>}
      <Card className="mt-4 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-petal/60 text-palm"><Icon name="envelope" className="size-7" /></span>
        {!codeOnly && <>
          <p className="mt-2 font-bold">RSVP first, then this opens</p>
          <p className="mt-1 text-sm text-muted">It takes 30 seconds, and it tells everyone who you are.</p>
          <Btn href="#/rsvp" className="mt-4 w-full">RSVP now</Btn>
          {!open && <button onClick={() => setOpen(true)} className="mt-2 min-h-11 text-sm font-bold text-palm underline decoration-gold underline-offset-4">I’ve already replied</button>}
        </>}
        {open && (
          <form onSubmit={save} className={codeOnly ? '' : 'mt-4 border-t border-line pt-4'}>
            <p className="mt-2 text-sm text-muted">Enter the guest code you saw after replying. It’s also under <b>Install</b> on the phone you replied from.</p>
            <div className="mt-3 flex gap-2">
              <input aria-label="Guest code" value={text} onChange={e => setText(e.target.value)} placeholder="Guest code" autoCapitalize="none" autoCorrect="off"
                className="min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 py-3" />
              <Btn type="submit" disabled={busy || !text.trim()}>{busy ? 'Checking…' : 'Open'}</Btn>
            </div>
          </form>
        )}
      </Card>
    </div>
  )
}
