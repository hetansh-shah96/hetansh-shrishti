import { motion } from 'motion/react'
import { useState } from 'react'
import { TEAMS, type Team } from '../config'
import { guestToken } from '../lib/guest'
import { fetchTeams, usePoll } from '../lib/live'
import { sb } from '../lib/supabase'
import { Hetansh, Shrishti } from './Characters'

type Player = { id: string; name: string; team: Team; family: string; points: number }
const fetchPlayers = async () => { const r = await sb.rpc('player_leaderboard'); if (r.error) throw r.error; return (r.data ?? []) as Player[] }
const fetchMe = async () => { const t = guestToken(); if (!t) return null; return ((await sb.rpc('guest_me', { p_token: t })).data as { id: string } | null)?.id ?? null }

/** Team Hetansh vs Team Shrishti tug-of-war, plus (full size) the individual leaderboard. */
export function TeamScore({ compact = false }: { compact?: boolean }) {
  const s = usePoll(fetchTeams, 20000, [], 'teams')
  const players = usePoll(fetchPlayers, 30000, [], compact ? undefined : 'players')
  const me = usePoll(fetchMe, 600000)
  const [view, setView] = useState<'teams' | 'players'>('teams')
  const g = s?.groom ?? 0, b = s?.bride ?? 0, total = g + b
  const pct = total ? (g / total) * 100 : 50
  const lead = g === b ? null : g > b ? 'groom' : 'bride'
  const top = (players ?? []).slice(0, compact ? 3 : 10)
  const myRank = me ? (players ?? []).findIndex(p => p.id === me) : -1

  return (
    <div className="rounded-3xl border border-line bg-paper p-4 shadow-[0_18px_40px_-28px_rgba(59,15,58,.55)]">
      <div className="flex justify-center gap-1">
        {(['teams', 'players'] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.16em] ${view === v ? 'bg-ink text-cream' : 'text-gold-deep'}`}>
            {v === 'teams' ? 'Team battle' : 'Top players'}
          </button>
        ))}
      </div>

      {view === 'teams' ? (
        <>
          <div className="mt-2 flex items-end justify-between gap-4">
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
            {s ? `${s.players_groom} vs ${s.players_bride} players · quiz, photos, hunt & bingo all score` : 'Loading scores…'}
          </p>
        </>
      ) : (
        <div className="mt-2">
          {top.length ? (
            <ol className="divide-y divide-line">
              {top.map((p, i) => (
                <motion.li key={p.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  className={`flex items-center gap-3 py-2 ${p.id === me ? 'rounded-lg bg-blush/50 px-2' : ''}`}>
                  <span className="w-7 text-center font-display text-lg font-bold text-gold-deep">{i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-sm"><b>{p.name}</b>{p.id === me ? ' (you)' : ''} <span className="text-muted">· {p.family}</span></span>
                  <span className="text-sm">{TEAMS[p.team].emoji}</span>
                  <b className="w-12 text-right tabular-nums">{p.points}</b>
                </motion.li>
              ))}
            </ol>
          ) : <p className="py-4 text-center text-sm text-muted">No points yet. Play the quiz, bingo or the hunt to get on the board!</p>}
          {myRank >= top.length && <p className="mt-2 text-center text-xs font-bold text-rani">You’re #{myRank + 1} with {players![myRank].points} points</p>}
        </div>
      )}
    </div>
  )
}
