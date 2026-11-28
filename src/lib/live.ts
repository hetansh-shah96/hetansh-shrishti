import { useEffect, useRef, useState } from 'react'
import { sb } from './supabase'

export type Announcement = { id: string; title: string; body: string | null; pinned: boolean; created_at: string }
export type LiveStatus = { text: string; sub?: string; updated_at: string } | null
export type TeamScores = { groom: number; bride: number; players_groom: number; players_bride: number }

const SEEN = 'hs-ann-seen'

/** Poll a cheap RPC while the page is visible. */
export function usePoll<T>(fn: () => Promise<T>, ms: number, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null)
  const fnRef = useRef(fn); fnRef.current = fn
  useEffect(() => {
    let alive = true
    const tick = async () => { if (document.visibilityState === 'visible') { try { const d = await fnRef.current(); if (alive) setData(d) } catch { /* offline: keep last */ } } }
    tick(); const t = setInterval(tick, ms)
    const vis = () => document.visibilityState === 'visible' && tick()
    document.addEventListener('visibilitychange', vis)
    return () => { alive = false; clearInterval(t); document.removeEventListener('visibilitychange', vis) }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  return data
}

export const fetchAnnouncements = async () => ((await sb.rpc('announcements_list')).data ?? []) as Announcement[]
export const fetchStatus = async () => ((await sb.rpc('live_status')).data ?? null) as LiveStatus
export const fetchTeams = async () => (await sb.rpc('team_scores')).data as TeamScores

/** Announcements with unread tracking + a system notification for new ones (if the guest allowed it). */
export function useAnnouncements() {
  const list = usePoll(fetchAnnouncements, 30000)
  const seen = Number(localStorage.getItem(SEEN) ?? 0)
  const unread = (list ?? []).filter(a => new Date(a.created_at).getTime() > seen).length
  const lastNotified = useRef(seen)
  useEffect(() => {
    if (!list?.length || !('Notification' in window) || Notification.permission !== 'granted') return
    const fresh = list.filter(a => new Date(a.created_at).getTime() > lastNotified.current)
    if (fresh.length && lastNotified.current) fresh.slice(0, 2).forEach(a => new Notification(a.title, { body: a.body ?? '', icon: 'favicon.svg' }))
    lastNotified.current = Math.max(lastNotified.current, ...list.map(a => new Date(a.created_at).getTime()))
  }, [list])
  const markSeen = () => localStorage.setItem(SEEN, String(Date.now()))
  return { list, unread, markSeen }
}

export async function askNotifications() {
  if (!('Notification' in window)) return 'unsupported'
  return Notification.permission === 'default' ? Notification.requestPermission() : Notification.permission
}
