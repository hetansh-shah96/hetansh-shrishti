import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { createContext, useContext, useState, useCallback } from 'react'
import { Toast } from './Decor'
import { Icon, type IconName } from './Icon'

export function Card({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut', delay }}
      className={`rounded-3xl border border-line bg-paper p-5 shadow-card ${className}`}>
      {children}
    </motion.section>
  )
}

/** Small label above a heading. Sentence case, untracked, readable: used only where it carries a fact (a date, a step). */
export const Eyebrow = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <p className={`text-[13px] font-semibold text-palm in-[.night]:text-petal ${className}`}>{children}</p>

export const H2 = ({ children }: { children: ReactNode }) =>
  <h2 className="font-display text-[1.8rem] font-bold leading-tight text-ink">{children}</h2>

export function Btn({ children, onClick, href, variant = 'primary', className = '', type = 'button', disabled }: {
  children: ReactNode; onClick?: () => void; href?: string; variant?: 'primary' | 'ghost' | 'gold'; className?: string; type?: 'button' | 'submit'; disabled?: boolean
}) {
  const cls = {
    // One primary recipe everywhere; 'gold' is kept as an alias so older call sites stay valid.
    primary: 'bg-action text-on-action',
    gold: 'bg-action text-on-action',
    ghost: 'border border-ink/20 bg-paper text-palm',
  }[variant]
  const base = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:border-transparent disabled:bg-line disabled:text-muted ${cls} ${className}`
  if (href) return <motion.a whileTap={{ scale: 0.95 }} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={base}>{children}</motion.a>
  return <motion.button whileTap={{ scale: 0.95 }} type={type} onClick={onClick} disabled={disabled} className={base}>{children}</motion.button>
}

const ToastCtx = createContext<(m: string) => void>(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null)
  const show = useCallback((m: string) => { setMsg(m); setTimeout(() => setMsg(cur => (cur === m ? null : cur)), 2600) }, [])
  return <ToastCtx.Provider value={show}>{children}<Toast msg={msg} /></ToastCtx.Provider>
}

/** A shaking padlock tile for features that unlock in a later phase. */
export function LockedTile({ emoji, title, when }: { emoji: string; title: string; when: string }) {
  const toast = useToast()
  const [shake, setShake] = useState(0)
  return (
    <motion.button key={shake} onClick={() => { setShake(s => s + 1); toast(`Unlocks ${when}`) }}
      animate={shake ? { x: [0, -6, 6, -4, 4, 0] } : {}} transition={{ duration: 0.4 }}
      className="relative rounded-2xl border border-dashed border-line bg-cream/60 px-2 py-3 text-center">
      <span className="block text-2xl grayscale">{emoji}</span>
      <span className="mt-1 block text-[12px] font-semibold text-muted">{title}</span>
    </motion.button>
  )
}

/** Full-page placeholder for a feature that unlocks in a later phase. */
export function LockedPage({ emoji, title, when, teaser }: { emoji: string; title: string; when: string; teaser: string }) {
  return (
    <div className="pt-16 text-center">
      <motion.div className="mx-auto grid size-28 place-items-center rounded-full bg-paper text-6xl shadow-[0_18px_40px_-20px_rgba(18,56,47,.5)]"
        animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 3, repeat: Infinity }}>{emoji}</motion.div>
      <p className="mt-6 text-sm font-semibold text-palm">Unlocks {when}</p>
      <h2 className="mt-2 font-display text-3xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-xs text-sm text-muted">{teaser}</p>
          </div>
  )
}

/** Preview for day-of features while everything else is open early: says what it is and when it starts. */
export function ComesAlive({ icon, title, teaser }: { icon: IconName; title: string; teaser: string }) {
  return (
    <div className="pt-10">
      <div className="rounded-3xl border border-line bg-paper p-6 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-petal/60 text-palm"><Icon name={icon} className="size-8" /></span>
        <h2 className="mt-4 font-display text-3xl font-bold">{title}</h2>
        <p className="mx-auto mt-2 max-w-xs text-[15px] text-ink-soft">{teaser}</p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-bold text-palm"><Icon name="clock" className="size-4" />Comes alive on 28–29 May</p>
      </div>
      <a href="#/fun" className="mt-4 block py-3 text-center text-sm font-bold text-action">Back to everything in the app</a>
    </div>
  )
}

/** Section heading inside a card. */
export const H3 = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <h3 className={`font-display text-xl font-bold leading-snug text-ink ${className}`}>{children}</h3>
