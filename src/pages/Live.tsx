import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { LIVESTREAM_URL, REACTIONS } from '../config'
import { JoinGate } from '../components/JoinGate'
import { TeamScore } from '../components/TeamScore'
import { Btn, Card, ComesAlive, Eyebrow, LockedPage, H3 } from '../components/ui'
import { guestToken } from '../lib/guest'
import { fetchStatus, useAnnouncements, usePoll } from '../lib/live'
import { dayOfOpen, fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'

/** Wedding-day screen: what's happening now, latest update, emoji to the big screen, livestream. */
export default function Live() {
  if (!dayOfOpen()) return <ComesAlive icon="live" title="Live on the day" teaser="Follow every ritual as it happens, send reactions to the big screen, and watch the livestream from anywhere." />
  if (!isUnlocked(4)) return <LockedPage emoji="📡" title="Live on the day" when={fmtDate(phaseInfo(4).unlock)} teaser="Follow every ritual as it happens, send emoji to the big screen, and watch the livestream from anywhere." />
  return <LiveScreen />
}

function LiveScreen() {
  const status = usePoll(fetchStatus, 10000, [], 'status')
  const { list } = useAnnouncements()
  const latest = list?.[0]
  return (
    <div className="space-y-5 pt-6">
      <Card className="night relative overflow-hidden text-center text-cream">
        <motion.span className="absolute right-4 top-4 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-lotus" animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <span className="size-2 rounded-full bg-lotus" /> Live
        </motion.span>
        <Eyebrow className="text-gold">Happening now</Eyebrow>
        <AnimatePresence mode="wait">
          <motion.div key={status?.text ?? 'none'} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
            <h1 className="mt-2 font-display text-4xl font-bold">{status?.text ?? 'Getting ready…'}</h1>
            {status?.sub && <p className="mt-1 text-white/75">{status.sub}</p>}
            {status?.updated_at && <p className="mt-2 text-xs text-white/50">updated {new Date(status.updated_at).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}</p>}
          </motion.div>
        </AnimatePresence>
        {LIVESTREAM_URL && <Btn variant="gold" href={LIVESTREAM_URL} className="mt-4 w-full">▶ Watch the livestream</Btn>}
      </Card>

      {latest && (
        <Card><Eyebrow>Latest update</Eyebrow><H3 className="mt-1">{latest.title}</H3>{latest.body && <p className="mt-1 whitespace-pre-line text-sm text-ink-soft">{latest.body}</p>}
          <a href="#/chat" className="mt-1 inline-block py-2 text-sm font-bold text-action">All updates ›</a></Card>
      )}

      <JoinGate why="Reactions">{() => <ReactionPad />}</JoinGate>
      <TeamScore />
    </div>
  )
}

function ReactionPad() {
  const [bursts, setBursts] = useState<{ id: number; e: string; x: number }[]>([])
  const send = (e: string) => {
    const id = Date.now() + Math.random()
    setBursts(b => [...b.slice(-12), { id, e, x: 10 + Math.random() * 80 }])
    navigator.vibrate?.(10)
    sb.rpc('react', { p_token: guestToken(), p_emoji: e }).then(() => {}) // builders only fire when awaited/then'd
  }
  return (
    <Card className="relative overflow-hidden">
      <H3>Send love to the big screen</H3>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {REACTIONS.map(e => <motion.button key={e} whileTap={{ scale: 1.5 }} onClick={() => send(e)} className="aspect-square rounded-2xl bg-cream text-3xl">{e}</motion.button>)}
      </div>
      <AnimatePresence>
        {bursts.map(b => (
          <motion.span key={b.id} className="pointer-events-none absolute bottom-10 text-3xl" style={{ left: `${b.x}%` }}
            initial={{ y: 0, opacity: 1, scale: 0.6 }} animate={{ y: -220, opacity: 0, scale: 1.4 }} transition={{ duration: 1.6 }}
            onAnimationComplete={() => setBursts(bs => bs.filter(x => x.id !== b.id))}>{b.e}</motion.span>
        ))}
      </AnimatePresence>
    </Card>
  )
}
