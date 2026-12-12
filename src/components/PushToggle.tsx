import { motion } from 'motion/react'
import { Icon } from './Icon'
import { useEffect, useState } from 'react'
import { disablePush, enablePush, pushState, type PushState } from '../lib/push'
import { useToast } from './ui'

/** "Get updates on your phone" card. Handles iPhone's add-to-home-screen rule and blocked permissions. */
export function PushToggle({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  const toast = useToast()
  const [state, setState] = useState<PushState | null>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => { pushState().then(setState).catch(() => setState('unsupported')) }, [])
  if (!state || state === 'unsupported') return null

  async function turnOn() {
    setBusy(true)
    try {
      const s = await enablePush(); setState(s)
      toast(s === 'on' ? 'Alerts on. We’ll ping you for big updates only' : s === 'denied' ? 'Alerts are blocked in your browser settings' : 'Alerts not turned on')
    } catch { toast('Could not turn on alerts, try again') }
    setBusy(false)
  }
  async function turnOff() { setBusy(true); setState(await disablePush().catch(() => state)); setBusy(false); toast('Alerts off') }

  if (compact) {
    if (state === 'on') return <button onClick={turnOff} disabled={busy} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-bold"><Icon name="bell" className="size-4" />Alerts on</button>
    if (state === 'off') return <button onClick={turnOn} disabled={busy} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-action px-3 py-1.5 text-xs font-bold text-on-action"><Icon name="bell" className="size-4" />Turn on alerts</button>
    return null
  }

  const box = dark ? 'border-white/20 bg-white/10 text-cream' : 'border-line bg-paper'
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`flex items-center gap-3 rounded-3xl border p-4 ${box}`}>
      <motion.span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${dark ? 'bg-white/10 text-gold' : 'bg-petal/60 text-palm'}`} animate={state === 'off' ? { rotate: [0, -12, 12, -8, 8, 0] } : {}} transition={{ duration: 1.2, repeat: 2, repeatDelay: 2.5 }}><Icon name="bell" className="size-6" /></motion.span>
      <div className="min-w-0 flex-1">
        {state === 'on' && <><p className="font-bold">Alerts are on</p><p className={`text-xs ${dark ? 'text-white/70' : 'text-muted'}`}>We’ll ping this phone for big updates only.</p></>}
        {state === 'off' && <><p className="font-bold">Get updates on your phone</p><p className={`text-xs ${dark ? 'text-white/70' : 'text-muted'}`}>Timings, reminders and “baraat is leaving!”, even when the app is closed.</p></>}
        {state === 'denied' && <><p className="font-bold">Alerts are blocked</p><p className={`text-xs ${dark ? 'text-white/70' : 'text-muted'}`}>Allow notifications for this site in your browser settings, then come back.</p></>}
        {state === 'ios-needs-install' && <><p className="font-bold">iPhone? Add us to your Home Screen</p><p className={`text-xs ${dark ? 'text-white/70' : 'text-muted'}`}>Tap Share <b>⎙</b> → <b>Add to Home Screen</b>, open the app from there, then turn on alerts. (Apple only allows alerts for home-screen apps.)</p></>}
      </div>
      {state === 'off' && <button onClick={turnOn} disabled={busy} className="shrink-0 rounded-full bg-action px-4 py-2.5 text-sm font-bold text-on-action">{busy ? '…' : 'Turn on'}</button>}
      {state === 'on' && <button onClick={turnOff} disabled={busy} className={`shrink-0 text-xs font-semibold underline ${dark ? 'text-white/70' : 'text-muted'}`}>Turn off</button>}
    </motion.div>
  )
}
