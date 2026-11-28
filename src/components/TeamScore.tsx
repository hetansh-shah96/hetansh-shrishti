import { motion } from 'motion/react'
import { TEAMS } from '../config'
import { fetchTeams, usePoll } from '../lib/live'
import { Hetansh, Shrishti } from './Characters'

/** Live tug-of-war bar: Team Hetansh vs Team Shrishti. */
export function TeamScore({ compact = false }: { compact?: boolean }) {
  const s = usePoll(fetchTeams, 20000, [], 'teams')
  const g = s?.groom ?? 0, b = s?.bride ?? 0, total = g + b
  const pct = total ? (g / total) * 100 : 50
  const lead = g === b ? null : g > b ? 'groom' : 'bride'
  return (
    <div className="rounded-3xl border border-line bg-paper p-4 shadow-[0_18px_40px_-28px_rgba(59,15,58,.55)]">
      <p className="text-center text-[11px] font-bold uppercase tracking-[.24em] text-gold-deep">Team battle</p>
      <div className="mt-2 flex items-end justify-between">
        <div className="flex items-end gap-1">
          {!compact && <Hetansh pose={lead === 'groom' ? 'wave' : 'idle'} outfit="casual" className="w-14" />}
          <div><p className="text-xs font-extrabold" style={{ color: TEAMS.groom.color }}>{TEAMS.groom.emoji} {TEAMS.groom.name}</p>
            <motion.p key={g} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="font-display text-3xl font-bold tabular-nums">{g}</motion.p></div>
        </div>
        <div className="flex items-end gap-1 text-right">
          <div><p className="text-xs font-extrabold" style={{ color: '#a77d06' }}>{TEAMS.bride.name} {TEAMS.bride.emoji}</p>
            <motion.p key={b} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="font-display text-3xl font-bold tabular-nums">{b}</motion.p></div>
          {!compact && <Shrishti pose={lead === 'bride' ? 'wave' : 'idle'} outfit="casual" flip className="w-14" />}
        </div>
      </div>
      <div className="relative mt-2 h-4 overflow-hidden rounded-full" style={{ background: TEAMS.bride.color }}>
        <motion.div className="h-full" style={{ background: TEAMS.groom.color }} animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 60 }} />
        <motion.span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-base" animate={{ left: `${pct}%` }} transition={{ type: 'spring', stiffness: 60 }}>💥</motion.span>
      </div>
      <p className="mt-2 text-center text-xs text-muted">
        {s ? `${s.players_groom} vs ${s.players_bride} players · quiz, photos & scavenger hunt all score` : 'Loading scores…'}
      </p>
    </div>
  )
}
