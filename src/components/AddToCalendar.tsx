import { motion, AnimatePresence } from 'motion/react'
import { Icon } from './Icon'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { DAYS } from '../config'
import { downloadIcs, googleCalendarUrl } from '../lib/calendar'

/** "Save to my calendar" button that opens a sheet: Google Calendar per day, or an .ics with both days for Apple/Outlook. */
export function AddToCalendar({ className = '', label = 'Save to my calendar', dark = false }: { className?: string; label?: string; dark?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.button type="button" whileTap={{ scale: 0.95 }} onClick={e => { e.stopPropagation(); setOpen(true) }}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${dark ? 'border border-white/30 bg-white/10 text-cream' : 'border border-line bg-paper text-palm'} ${className}`}>
        {label}
      </motion.button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-peacock/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
              <motion.div role="dialog" aria-label="Save to calendar" className="w-full max-w-[560px] rounded-t-3xl bg-cream p-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-ink"
                initial={{ y: 320 }} animate={{ y: 0 }} exit={{ y: 320 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }} onClick={e => e.stopPropagation()}>
                <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-line" />
                <p className="text-center font-display text-xl font-bold">Save the dates</p>
                <h3 className="mt-1 text-center font-display text-2xl font-bold">Add us to your calendar</h3>
                <div className="mt-5 space-y-2.5">
                  {[...DAYS].reverse().map(d => (
                    <a key={d.id} href={googleCalendarUrl(d)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-paper p-3.5 font-semibold">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-palm shadow-sm"><Icon name="calendar" className="size-5" /></span>
                      <span className="min-w-0 flex-1"><span className="block">Google Calendar · {Number(d.date.slice(8))} May</span>
                        <span className="block text-xs font-medium text-muted">{d.title}{d.tentative ? ' (tentative)' : ''}</span></span>
                      <span className="text-action">›</span>
                    </a>
                  ))}
                  <button type="button" onClick={() => { downloadIcs(); setOpen(false) }}
                    className="flex w-full items-center gap-3 rounded-2xl border border-line bg-paper p-3.5 text-left font-semibold">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-palm shadow-sm"><Icon name="download" className="size-5" /></span>
                    <span className="min-w-0 flex-1"><span className="block">Apple / Outlook / other</span>
                      <span className="block text-xs font-medium text-muted">Both days in one file, with reminders a week and a day before</span></span>
                    <span className="text-action">↓</span>
                  </button>
                </div>
                <p className="mt-4 text-center text-xs text-muted">Timings will be updated in the app; your calendar entry links back here.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>, document.body)}
    </>
  )
}
