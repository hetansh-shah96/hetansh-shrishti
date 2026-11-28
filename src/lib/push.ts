import { PUSH_PUBLIC_KEY } from '../config'
import { guestToken, inviteCode } from './guest'
import { sb } from './supabase'

export type PushState = 'unsupported' | 'ios-needs-install' | 'denied' | 'off' | 'on'
const FLAG = 'hs-push-on'

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true
const swReady = () => Promise.race([navigator.serviceWorker.ready, new Promise<null>(r => setTimeout(() => r(null), 4000))])

function keyBytes(b64: string) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4)
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(raw, c => c.charCodeAt(0))
}

export async function pushState(): Promise<PushState> {
  if (!('serviceWorker' in navigator)) return 'unsupported'
  if (isIOS() && !isStandalone()) return 'ios-needs-install' // iPhone only allows push for home-screen apps
  if (!('PushManager' in window) || !('Notification' in window)) return 'unsupported'
  if (Notification.permission === 'denied') return 'denied'
  const reg = await swReady()
  const sub = await reg?.pushManager.getSubscription()
  return sub ? 'on' : 'off'
}

/** Ask permission, subscribe this phone, and register it with the server. */
export async function enablePush(): Promise<PushState> {
  const perm = await Notification.requestPermission()
  if (perm !== 'granted') return perm === 'denied' ? 'denied' : 'off'
  const reg = await swReady()
  if (!reg) throw new Error('Service worker not ready')
  const sub = (await reg.pushManager.getSubscription()) ??
    await Promise.race([
      reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(PUSH_PUBLIC_KEY) }),
      new Promise<never>((_, rej) => setTimeout(() => rej(new Error('Push service did not answer')), 20000)),
    ])
  const { error } = await sb.rpc('push_subscribe', { p_sub: sub.toJSON(), p_code: inviteCode(), p_token: guestToken() })
  if (error) throw error
  localStorage.setItem(FLAG, '1')
  return 'on'
}

export async function disablePush(): Promise<PushState> {
  const reg = await swReady()
  const sub = await reg?.pushManager.getSubscription()
  if (sub) { await sb.rpc('push_unsubscribe', { p_endpoint: sub.endpoint }); await sub.unsubscribe() }
  localStorage.removeItem(FLAG)
  return 'off'
}

export const pushIsOn = () => localStorage.getItem(FLAG) === '1'

/** Host: send a push to every subscribed phone. */
export async function sendPush(hostKey: string, title: string, body?: string, url = './#/chat') {
  const { data, error } = await sb.functions.invoke('send-push', { body: { key: hostKey, title, body, url } })
  if (error) throw error
  return data as { sent: number; failed: number; retired: number; total: number }
}
