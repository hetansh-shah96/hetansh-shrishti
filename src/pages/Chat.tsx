import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CHANNELS, TEAMS, type Team } from '../config'
import { JoinGate } from '../components/JoinGate'
import { Icon } from '../components/Icon'
import { Card, H2, LockedPage, useToast } from '../components/ui'
import { guestToken, type Guest } from '../lib/guest'
import { useAnnouncements, usePoll } from '../lib/live'
import { PushToggle } from '../components/PushToggle'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'

type Msg = { id: string; body: string; created_at: string; name: string; team: Team; family: string; mine: boolean }
const time = (iso: string) => new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })

export default function Chat() {
  if (!isUnlocked(3)) return <LockedPage emoji="💬" title="Chat & announcements" when={fmtDate(phaseInfo(3).unlock)} teaser="Group chat for travel, DJ night plans and questions, plus live updates from us." />
  return <JoinGate why="Chat">{g => <ChatRoom guest={g} />}</JoinGate>
}

function ChatRoom({ guest }: { guest: Guest }) {
  const toast = useToast()
  const [channel, setChannel] = useState<'news' | (typeof CHANNELS)[number]['id']>('news')
  const [text, setText] = useState('')
  const [nonce, setNonce] = useState(0)
  const { list: news, unread, markSeen } = useAnnouncements()
  const msgs = usePoll(async () => channel === 'news' ? [] : ((await sb.rpc('chat_list', { p_token: guestToken(), p_channel: channel })).data ?? []) as Msg[], 5000, [channel, nonce])
  const bottom = useRef<HTMLDivElement>(null)

  useEffect(() => { if (channel === 'news') markSeen() }, [channel, news]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs?.length])

  async function send(e: FormEvent) {
    e.preventDefault()
    if (!text.trim() || channel === 'news') return
    const body = text; setText('')
    const { error } = await sb.rpc('chat_send', { p_token: guestToken(), p_channel: channel, p_body: body })
    if (error) { setText(body); return toast(error.message.includes('Slow') ? 'Slow down a little 🙂' : 'Message not sent, try again') }
    setNonce(n => n + 1)
  }
  const hide = async (m: Msg) => { await sb.rpc('chat_hide_own', { p_token: guestToken(), p_id: m.id }); setNonce(n => n + 1) }

  return (
    <div className="pt-5">
      <div className="flex items-center justify-between">
        <div><H2>Chat</H2><p className="text-sm text-muted">Hi {guest.name} {TEAMS[guest.team].emoji}</p></div>
        <PushToggle compact />
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2">
        {[{ id: 'news', name: 'Updates' } as const, ...CHANNELS].map(c => (
          <button key={c.id} onClick={() => setChannel(c.id)} className={`relative min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${channel === c.id ? 'border-action bg-action text-on-action' : 'border-line bg-paper text-ink-soft'}`}>
            {c.name}
            {c.id === 'news' && unread > 0 && channel !== 'news' && <span className="absolute -right-1 -top-1 rounded-full bg-lotus px-1.5 text-xs font-bold text-white">{unread}</span>}
          </button>
        ))}
      </div>

      {channel === 'news' ? (
        <div className="mt-2 space-y-3">
          {(news ?? []).map(a => (
            <Card key={a.id} className={a.pinned ? '!border-gold' : ''}>
              <p className="text-xs font-semibold text-muted">{a.pinned ? 'Pinned, ' : ''}{new Date(a.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>
              <h3 className="mt-1 font-display text-xl font-bold">{a.title}</h3>
              {a.body && <p className="mt-1 whitespace-pre-line text-sm text-ink-soft">{a.body}</p>}
            </Card>
          ))}
          {news && !news.length && <p className="py-10 text-center text-sm text-muted">No updates yet. We’ll post timings, reminders and surprises here.</p>}
        </div>
      ) : (
        <>
          <p className="text-xs text-muted">{CHANNELS.find(c => c.id === channel)?.about}</p>
          <div className="mt-3 flex min-h-[50vh] flex-col gap-2 pb-36">
            <AnimatePresence initial={false}>
              {(msgs ?? []).map(m => (
                <motion.div key={m.id} layout initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
                  className={`max-w-[82%] rounded-2xl px-3 py-2 ${m.mine ? 'self-end rounded-br-md bg-petal' : 'rounded-bl-md border border-line bg-paper'}`}>
                  {!m.mine && <p className="text-xs font-extrabold" style={{ color: TEAMS[m.team].ink }}>{m.name} <span className="font-semibold text-muted">({m.family})</span></p>}
                  <p className="whitespace-pre-line break-words text-[15px]">{m.body}</p>
                  <p className="mt-0.5 text-right text-xs text-muted">{time(m.created_at)}{m.mine && <button onClick={() => hide(m)} className="ml-1 inline-block min-h-8 px-2 underline">remove</button>}</p>
                </motion.div>
              ))}
            </AnimatePresence>
            {msgs && !msgs.length && <p className="py-10 text-center text-sm text-muted">Be the first to say something 👋</p>}
            <div ref={bottom} />
          </div>
          <form onSubmit={send} className="fixed inset-x-0 bottom-[calc(68px+env(safe-area-inset-bottom))] z-20 flex justify-center bg-[linear-gradient(transparent,var(--color-cream)_35%)] px-4 pb-2 pt-6">
            <div className="flex w-full max-w-[528px] gap-2">
              <input id="chat-input" value={text} onChange={e => setText(e.target.value)} maxLength={1000} placeholder={`Message ${CHANNELS.find(c => c.id === channel)?.name ?? 'everyone'}`}
                className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-3 text-[15px]" />
              <motion.button whileTap={{ scale: 0.9 }} type="submit" className="grid size-12 shrink-0 place-items-center rounded-full bg-action text-lg text-on-action" aria-label="Send"><Icon name="send" className="size-5" /></motion.button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
