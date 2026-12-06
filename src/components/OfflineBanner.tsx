import { motion, AnimatePresence } from 'motion/react'
import { Icon } from './Icon'
import { useOnline } from '../lib/online'

/** Small pill at the top when the phone has no signal. Saved content keeps working underneath. */
export function OfflineBanner() {
  const online = useOnline()
  return (
    <AnimatePresence>
      {!online && (
        <motion.div role="status" initial={{ y: -60 }} animate={{ y: 0 }} exit={{ y: -60 }}
          className="fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-[80] flex justify-center px-4 pt-2">
          <span className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-cream shadow-lg"><Icon name="wifi" className="mr-1.5 inline size-4 -translate-y-px" />Offline: showing saved info</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
