import confetti from 'canvas-confetti'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { HUNT_TASKS, TEAMS } from '../config'
import { JoinGate } from '../components/JoinGate'
import { TeamScore } from '../components/TeamScore'
import { Card, ComesAlive, H2, LockedPage, useToast } from '../components/ui'
import { guestToken, photoUrl, type Guest } from '../lib/guest'
import { usePoll } from '../lib/live'
import { dayOfOpen, fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'
import { uploadPhoto } from '../lib/upload'
import type { Photo } from './Photos'

export default function Hunt() {
  if (!dayOfOpen()) return <ComesAlive icon="search" title="Scavenger hunt" teaser="A list of moments to snap at the wedding. Every photo scores for your team." />
  if (!isUnlocked(4)) return <LockedPage emoji="📸" title="Photo scavenger hunt" when={fmtDate(phaseInfo(4).unlock)} teaser="Snap the moments on the list. Every photo scores for your team." />
  return <JoinGate why="Scavenger hunt">{g => <HuntList guest={g} />}</JoinGate>
}

function HuntList({ guest }: { guest: Guest }) {
  const toast = useToast()
  const [nonce, setNonce] = useState(0)
  const [busy, setBusy] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const pending = useRef<(typeof HUNT_TASKS)[number] | null>(null)
  const mine = usePoll(async () => (((await sb.rpc('photo_list', { p_token: guestToken(), p_album: 'Scavenger Hunt' })).data ?? []) as Photo[]).filter(p => p.mine), 30000, [nonce])
  const done = new Map((mine ?? []).map(p => [p.hunt_task, p]))
  const points = HUNT_TASKS.filter(t => done.has(t.id)).reduce((a, t) => a + t.pts, 0)
  const max = HUNT_TASKS.reduce((a, t) => a + t.pts, 0)

  async function onFile(f: File | undefined) {
    const t = pending.current
    if (!f || !t) return
    setBusy(t.id)
    try {
      await uploadPhoto(f, { album: 'Scavenger Hunt', caption: t.task, huntTask: t.id, huntPoints: t.pts })
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 }, colors: [TEAMS[guest.team].color, '#c9a227', '#d42a6b'] })
      toast(`+${t.pts} for ${TEAMS[guest.team].name}! ${TEAMS[guest.team].emoji}`)
      setNonce(n => n + 1)
    } catch { toast('Upload failed, try again') }
    setBusy(null)
  }

  return (
    <div className="space-y-5 pt-6">
      <div><H2>Scavenger hunt</H2>
        <p className="mt-1 text-sm text-muted">Each photo also goes into the “Scavenger Hunt” album for everyone to see.</p></div>
      <Card className="!p-4">
        <div className="flex items-baseline justify-between"><span className="text-sm font-bold">Your points</span><span className="font-display text-3xl font-bold text-maroon tabular-nums">{points}<span className="text-base text-muted">/{max}</span></span></div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-rani" animate={{ width: `${(points / max) * 100}%` }} /></div>
      </Card>
      <input ref={input} type="file" accept="image/*" capture="environment" hidden onChange={e => { onFile(e.target.files?.[0]); e.target.value = '' }} />
      <div className="grid gap-2.5">
        {HUNT_TASKS.map((t, i) => {
          const p = done.get(t.id)
          return (
            <motion.button key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} whileTap={{ scale: 0.98 }}
              disabled={busy !== null} onClick={() => { pending.current = t; input.current?.click() }}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-left ${p ? 'border-leaf bg-leaf/10' : 'border-line bg-paper'}`}>
              {p ? <img src={photoUrl(p.path)} alt="" className="size-14 shrink-0 rounded-xl object-cover" /> : <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-cream text-3xl">{t.emoji}</span>}
              <span className="min-w-0 flex-1"><span className="block font-semibold leading-snug">{t.task}</span>
                <span className="text-xs font-bold text-gold-deep">{p ? '✅ Done · tap to add another' : busy === t.id ? 'Uploading…' : `+${t.pts} points · tap to snap`}</span></span>
            </motion.button>
          )
        })}
      </div>
      <TeamScore />
    </div>
  )
}
