import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { createContext, useContext, useState, useCallback } from 'react'
import { Toast } from './Decor'

export function Card({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 110, damping: 16, delay }}
      className={`border-t-2 border-ink bg-paper/70 px-4 pb-6 pt-4 ${className}`}>
      {children}
    </motion.section>
  )
}

export const Eyebrow = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <p className={`kicker flex items-center gap-2 text-rani ${className}`}><span className="inline-block size-1.5 bg-current" />{children}</p>

export const H2 = ({ children }: { children: ReactNode }) =>
  <h2 className="font-display text-[2.35rem] font-bold leading-[0.98] tracking-tight text-ink">{children}</h2>

export function Btn({ children, onClick, href, variant = 'primary', className = '', type = 'button', disabled }: {
  children: ReactNode; onClick?: () => void; href?: string; variant?: 'primary' | 'ghost' | 'gold'; className?: string; type?: 'button' | 'submit'; disabled?: boolean
}) {
  const cls = {
    primary: 'bg-ink text-cream hover:bg-rani',
    ghost: 'border border-ink bg-transparent text-ink hover:bg-ink hover:text-cream',
    gold: 'bg-rani text-white',
  }[variant]
  const base = `inline-flex items-center justify-center gap-2 px-5 py-3 text-[12px] font-extrabold uppercase tracking-[.16em] transition-colors disabled:opacity-50 ${cls} ${className}`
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
    <motion.button key={shake} onClick={() => { setShake(s => s + 1); toast(`🔒 Unlocks ${when}`) }}
      animate={shake ? { x: [0, -6, 6, -4, 4, 0] } : {}} transition={{ duration: 0.4 }}
      className="relative rounded-2xl border border-dashed border-line bg-cream/60 px-2 py-3 text-center">
      <span className="block text-2xl grayscale">{emoji}</span>
      <span className="mt-1 block text-[12px] font-semibold text-muted">{title}</span>
      <span className="absolute right-1.5 top-1.5 text-xs">🔒</span>
    </motion.button>
  )
}

/** Full-page placeholder for a feature that unlocks in a later phase. */
export function LockedPage({ emoji, title, when, teaser }: { emoji: string; title: string; when: string; teaser: string }) {
  return (
    <div className="pt-16 text-center">
      <motion.div className="mx-auto grid size-28 place-items-center rounded-full bg-paper text-6xl shadow-[0_18px_40px_-20px_rgba(59,15,58,.5)]"
        animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 3, repeat: Infinity }}>{emoji}</motion.div>
      <p className="mt-6 text-[11px] font-bold uppercase tracking-[.24em] text-gold-deep">Unlocks {when}</p>
      <h2 className="mt-2 font-display text-3xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-xs text-sm text-muted">{teaser}</p>
      <p className="mt-6 text-2xl">🔒</p>
    </div>
  )
}
