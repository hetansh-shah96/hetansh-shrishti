import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import {
  DISMISS_KEY, canNativeInstall, dismissInstall, iosBrowser, iosMajor, isAndroid, isIOS, isStandalone,
  nativeInstall, onOpenInstall, shouldAutoShow, subscribeInstall,
} from '../lib/install'
import { inviteCode, isMine } from '../lib/guest'
import { useToast } from './ui'

const icon = `${import.meta.env.BASE_URL}icon-192.png`

/** Android-style "Install app" bottom sheet. Real install button where the browser allows it, clear steps on iPhone. */
export function InstallPrompt() {
  const [open, setOpen] = useState(false)
  const native = useSyncExternalStore(subscribeInstall, canNativeInstall)
  const toast = useToast()

  useEffect(() => {
    // Never interrupt the invite / RSVP: there the offer comes on the thank-you card instead.
    const busy = () => /^#\/(i\/|rsvp)/.test(location.hash)
    const t = setTimeout(() => { if (shouldAutoShow() && !busy()) setOpen(true) }, 1500)
    const off = onOpenInstall(() => setOpen(true))
    return () => { clearTimeout(t); off() }
  }, [])

  function close() { dismissInstall(); setOpen(false) }
  async function install() {
    const ok = await nativeInstall()
    setOpen(false)
    if (ok) toast('Installing… find S & H on your home screen 🎉')
  }

  const ios = isIOS()
  const code = isMine() ? inviteCode() : ''
  const link = code ? `${location.origin}${location.pathname}#/i/${code}` : `${location.origin}${location.pathname}`

  return createPortal(
    <AnimatePresence>
      {open && !isStandalone() && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center bg-peacock/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div role="dialog" aria-label="Install the app"
            className="w-full max-w-[560px] rounded-t-[28px] bg-cream px-6 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-ink shadow-2xl"
            initial={{ y: 400 }} animate={{ y: 0 }} exit={{ y: 400 }} transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }} onDragEnd={(_, i) => { if (i.offset.y > 90) close() }}
            onClick={e => e.stopPropagation()}>
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line" />
            <div className="flex items-center gap-4">
              <img src={icon} alt="" className="size-16 shrink-0 rounded-[18px] shadow-md" />
              <div className="min-w-0 flex-1">
                <p className="text-lg font-extrabold leading-tight">Install S & H</p>
                <p className="text-sm text-muted">Shrishti & Hetansh · 29 May 2027</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] text-ink-soft">Get the wedding app on your home screen: opens full-screen, works with poor signal, and gets live alerts on the day.</p>

            {ios ? <IOSSteps link={link} code={code} /> : (
              native ? (
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <button onClick={close} className="rounded-full border border-line bg-paper py-3.5 font-bold text-ink-soft">Not now</button>
                  <button onClick={install} className="rounded-full bg-action py-3.5 font-bold text-on-action">Install</button>
                </div>
              ) : (
                <>
                  <ol className="mt-4 space-y-2 text-[15px]">
                    <Step n={1}>Tap the <b>⋮</b> menu at the top right of your browser</Step>
                    <Step n={2}>Tap <b>{isAndroid() ? 'Add to Home screen' : 'Install'}</b> (or <b>Install app</b>)</Step>
                  </ol>
                  <button onClick={close} className="mt-5 w-full rounded-full border border-line bg-paper py-3.5 font-bold text-ink-soft">Got it</button>
                </>
              )
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )

  function IOSSteps({ link, code }: { link: string; code: string }) {
    const browser = iosBrowser()
    const ios26 = iosMajor() >= 26
    async function copy(text: string, msg: string) {
      try { await navigator.clipboard.writeText(text); toast(msg) } catch { toast(text) }
    }
    if (browser === 'other') return (
      <>
        <div className="mt-4 rounded-2xl border border-marigold/50 bg-marigold/15 p-3.5 text-[15px]">
          <p className="font-bold">Open this page in Safari first</p>
          <p className="mt-0.5 text-sm text-ink-soft">This in-app browser can’t add apps to your Home Screen. Tap <b>⋯</b> or the compass icon and choose <b>Open in Safari</b>, or copy the link and paste it into Safari.</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button onClick={close} className="rounded-full border border-line bg-paper py-3.5 font-bold text-ink-soft">Not now</button>
          <button onClick={() => copy(link, 'Link copied, paste it into Safari')} className="rounded-full bg-action py-3.5 font-bold text-on-action">Copy link</button>
        </div>
      </>
    )
    return (
      <>
        <ol className="mt-4 space-y-2 text-[15px]">
          {browser === 'chrome' ? <>
            <Step n={1}>Tap <ShareIcon /> <b>Share</b> at the top right, next to the address bar</Step>
            <Step n={2}>Tap <b>Add to Home Screen</b></Step>
            <Step n={3}>Tap <b>Add</b></Step>
          </> : ios26 ? <>
            <Step n={1}>Tap <b>⋯</b> next to the address bar (bottom of the screen)</Step>
            <Step n={2}>Tap <ShareIcon /> <b>Share</b></Step>
            <Step n={3}>Scroll down, tap <b>Add to Home Screen</b> (under <b>View More</b> if hidden)</Step>
            <Step n={4}>Keep <b>Open as Web App</b> on, then tap <b>Add</b></Step>
          </> : <>
            <Step n={1}>Tap <ShareIcon /> <b>Share</b> in Safari’s toolbar</Step>
            <Step n={2}>Scroll down, tap <b>Add to Home Screen</b></Step>
            <Step n={3}>Tap <b>Add</b></Step>
          </>}
        </ol>
        {code && (
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-paper p-3">
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-bold">Your guest code: <span className="font-mono text-action">{code}</span></p>
              <p className="text-muted">iPhone apps start fresh, so the app will ask for this once.</p>
            </div>
            <button onClick={() => copy(code, 'Guest code copied')} className="shrink-0 rounded-full border border-line px-3 py-2 text-sm font-bold">Copy</button>
          </div>
        )}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button onClick={close} className="rounded-full border border-line bg-paper py-3.5 font-bold text-ink-soft">Not now</button>
          <button onClick={() => { localStorage.setItem(DISMISS_KEY, 'installed'); setOpen(false) }} className="rounded-full bg-action py-3.5 font-bold text-on-action">I’ve added it</button>
        </div>
        {browser === 'safari' && (
          <motion.div aria-hidden className="pointer-events-none mt-2 text-center text-2xl text-action" animate={{ y: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>↓</motion.div>
        )}
      </>
    )
  }
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-action text-sm font-extrabold text-on-action">{n}</span>
      <span className="pt-0.5">{children}</span>
    </li>
  )
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" className="inline size-[18px] -translate-y-0.5 text-[#0a84ff]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-label="Share icon">
      <path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1" />
    </svg>
  )
}
