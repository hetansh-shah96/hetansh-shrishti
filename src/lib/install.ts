// "Install the app" support.
// Android/desktop Chrome fire `beforeinstallprompt`, which we catch early and replay from our own popup.
// iPhone Safari has no install API at all (still true in iOS 26), so there we show step-by-step help instead.

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let deferred: BIPEvent | null = null
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(f => f())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e as BIPEvent; notify() })
  window.addEventListener('appinstalled', () => { deferred = null; localStorage.setItem(DISMISS_KEY, 'installed'); notify() })
}

export const DISMISS_KEY = 'hs-install-dismissed'
export const subscribeInstall = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f) } }
export const canNativeInstall = () => !!deferred

export async function nativeInstall(): Promise<boolean> {
  if (!deferred) return false
  await deferred.prompt()
  const { outcome } = await deferred.userChoice
  deferred = null
  notify()
  return outcome === 'accepted'
}

export const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true

const ua = () => navigator.userAgent
/** iPhone/iPad, including iPadOS which pretends to be a Mac. */
export const isIOS = () => /iPhone|iPad|iPod/.test(ua()) || (ua().includes('Macintosh') && navigator.maxTouchPoints > 1)
export const isAndroid = () => /Android/.test(ua())
/** In-app browsers (WhatsApp, Instagram, Facebook…) can't add to Home Screen. */
export const isInAppBrowser = () => /FBAN|FBAV|Instagram|WhatsApp|Line\/|GSA\//.test(ua())
export type IOSBrowser = 'safari' | 'chrome' | 'other'
export const iosBrowser = (): IOSBrowser =>
  isInAppBrowser() ? 'other' : /CriOS/.test(ua()) ? 'chrome' : /FxiOS|EdgiOS|OPiOS/.test(ua()) ? 'other' : 'safari'
/** iOS 26 moved Share behind the "⋯" button in Safari's compact address bar. */
export const iosMajor = () => Number(/OS (\d+)_/.exec(ua())?.[1] ?? 0)

/** Show the popup automatically? Not when installed, and not again for 3 days after "Not now". */
export function shouldAutoShow() {
  if (isStandalone()) return false
  const d = localStorage.getItem(DISMISS_KEY)
  if (d === 'installed') return false
  if (d && Date.now() - Number(d) < 3 * 864e5) return false
  return isIOS() || isAndroid() || canNativeInstall()
}
export const dismissInstall = () => localStorage.setItem(DISMISS_KEY, String(Date.now()))

// Lets any screen (More, Home card) open the popup on demand.
const openers = new Set<() => void>()
export const onOpenInstall = (f: () => void) => { openers.add(f); return () => { openers.delete(f) } }
export const openInstall = () => openers.forEach(f => f())
