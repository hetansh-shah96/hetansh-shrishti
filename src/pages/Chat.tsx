import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CHANNELS, TEAMS, type Team } from '../config'
import { JoinGate } from '../components/JoinGate'
import { Card, Eyebrow, LockedPage, useToast } from '../components/ui'
import { guestToken, type Guest } from '../lib/guest'
import { askNotifications, useAnnouncements, usePoll } from '../lib/live'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'

type Msg = { id: string; body: string; created_at: string; name: string; team: Team; family: string; mine: boolean }
const time = (iso: string) => new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })

export default function Chat() {
  if (!isUnlocked(3)) return <LockedPage emoji="💬" title="Chat & announcements" when={fmtDate(phaseInfo(3).unlock)} teaser="Group chat for travel, sangeet practice and questions, plus live updates from us." />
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
  const [perm, setPerm] = useState(() => ('Notification' in window ? Notification.permission : 'unsupported'))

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
        <div><Eyebrow>Chat</Eyebrow><p className="text-sm text-muted">Hi {guest.name} {TEAMS[guest.team].emoji}</p></div>
        {perm === 'default' && <button onClick={async () => setPerm(await askNotifications() as NotificationPermission)} className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-bold">🔔 Turn on alerts</button>}
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2">
        {[{ id: 'news', name: 'Updates', emoji: '📣' } as const, ...CHANNELS].map(c => (
          <button key={c.id} onClick={() => setChannel(c.id)} className={`relative shrink-0 rounded-full border px-3.5 py-2 text-sm font-bold ${channel === c.id ? 'border-rani bg-rani text-white' : 'border-line bg-paper text-ink-soft'}`}>
            {c.emoji} {c.name}
            {c.id === 'news' && unread > 0 && channel !== 'news' && <span className="absolute -right-1 -top-1 rounded-full bg-gold px-1.5 text-[10px] text-plum">{unread}</span>}
          </button>
        ))}
      </div>

      {channel === 'news' ? (
        <div className="mt-2 space-y-3">
          {(news ?? []).map(a => (
            <Card key={a.id} className={a.pinned ? '!border-gold' : ''}>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold-deep">{a.pinned ? '📌 Pinned · ' : ''}{new Date(a.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>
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
                  className={`max-w-[82%] rounded-2xl px-3 py-2 ${m.mine ? 'self-end rounded-br-md bg-blush' : 'rounded-bl-md border border-line bg-paper'}`}>
                  {!m.mine && <p className="text-xs font-extrabold" style={{ color: TEAMS[m.team].color }}>{m.name} <span className="font-semibold text-muted">· {m.family}</span></p>}
                  <p className="whitespace-pre-line break-words text-[15px]">{m.body}</p>
                  <p className="mt-0.5 text-right text-[10.5px] text-muted">{time(m.created_at)}{m.mine && <button onClick={() => hide(m)} className="ml-2 underline">remove</button>}</p>
                </motion.div>
              ))}
            </AnimatePresence>
            {msgs && !msgs.length && <p className="py-10 text-center text-sm text-muted">Be the first to say something 👋</p>}
            <div ref={bottom} />
          </div>
          <form onSubmit={send} className="fixed inset-x-0 bottom-[68px] z-20 flex justify-center bg-[linear-gradient(transparent,var(--color-cream)_35%)] px-4 pb-2 pt-6">
            <div className="flex w-full max-w-[528px] gap-2">
              <input id="chat-input" value={text} onChange={e => setText(e.target.value)} maxLength={1000} placeholder={`Message #${channel}`}
                className="min-w-0 flex-1 rounded-full border border-line bg-white px-4 py-3 text-[15px] outline-none focus:border-rani" />
              <motion.button whileTap={{ scale: 0.9 }} type="submit" className="grid size-12 shrink-0 place-items-center rounded-full bg-rani text-lg text-white" aria-label="Send">➤</motion.button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
