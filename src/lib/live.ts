import { useEffect, useRef, useState } from 'react'
import { sb } from './supabase'

export type Announcement = { id: string; title: string; body: string | null; pinned: boolean; created_at: string }
export type LiveStatus = { text: string; sub?: string; updated_at: string } | null
export type TeamScores = { groom: number; bride: number; players_groom: number; players_bride: number }

const SEEN = 'hs-ann-seen'

/** Poll a cheap RPC while the page is visible. */
export function usePoll<T>(fn: () => Promise<T>, ms: number, deps: unknown[] = [], cacheKey?: string) {
  const [data, setData] = useState<T | null>(() => {
    if (!cacheKey) return null
    try { return JSON.parse(localStorage.getItem('hs-cache-' + cacheKey) ?? 'null') } catch { return null }
  })
  const fnRef = useRef(fn); fnRef.current = fn
  useEffect(() => {
    let alive = true
    const tick = async () => { if (document.visibilityState === 'visible') { try {
        const d = await fnRef.current()
        if (alive) setData(d)
        if (cacheKey) try { localStorage.setItem('hs-cache-' + cacheKey, JSON.stringify(d)) } catch { /* storage full */ }
      } catch { /* offline: keep last */ } } }
    tick(); const t = setInterval(tick, ms)
    const vis = () => document.visibilityState === 'visible' && tick()
    document.addEventListener('visibilitychange', vis)
    return () => { alive = false; clearInterval(t); document.removeEventListener('visibilitychange', vis) }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  return data
}

// Throw on network errors so usePoll keeps the cached copy instead of blanking it.
const must = <T,>(r: { data: unknown; error: unknown }) => { if (r.error) throw r.error; return r.data as T }
export const fetchAnnouncements = async () => must<Announcement[]>(await sb.rpc('announcements_list')) ?? []
export const fetchStatus = async () => must<LiveStatus>(await sb.rpc('live_status')) ?? null
export const fetchTeams = async () => must<TeamScores>(await sb.rpc('team_scores'))

/** Announcements with unread tracking + a system notification for new ones (if the guest allowed it). */
export function useAnnouncements() {
  const list = usePoll(fetchAnnouncements, 30000, [], 'announcements')
  const seen = Number(localStorage.getItem(SEEN) ?? 0)
  const unread = (list ?? []).filter(a => new Date(a.created_at).getTime() > seen).length
  const lastNotified = useRef(seen)
  useEffect(() => {
    if (!list?.length || !('Notification' in window) || Notification.permission !== 'granted' || localStorage.getItem('hs-push-on') === '1') return
    const fresh = list.filter(a => new Date(a.created_at).getTime() > lastNotified.current)
    if (fresh.length && lastNotified.current) fresh.slice(0, 2).forEach(a => new Notification(a.title, { body: a.body ?? '', icon: 'icon-192.png' }))
    lastNotified.current = Math.max(lastNotified.current, ...list.map(a => new Date(a.created_at).getTime()))
  }, [list])
  const markSeen = () => localStorage.setItem(SEEN, String(Date.now()))
  return { list, unread, markSeen }
}

export async function askNotifications() {
  if (!('Notification' in window)) return 'unsupported'
  return Notification.permission === 'default' ? Notification.requestPermission() : Notification.permission
}
