import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { H2 } from '../components/ui'
import { Icon } from '../components/Icon'
import { TeamScore } from '../components/TeamScore'
import { FEATURES, GROUPS, type Group } from '../lib/features'
import { isStandalone, openInstall } from '../lib/install'
import { dayOfOpen } from '../lib/phase'

/** "More": the one full list of the app, grouped. */
export default function Fun() {
  const liveNow = dayOfOpen()
  return (
    <div className="space-y-7 pt-6">
      <H2>Everything in the app</H2>
      {!isStandalone() && (
        <button onClick={openInstall} className="flex w-full items-center gap-4 rounded-3xl bg-peacock p-4 text-left text-cream">
          <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="size-12 shrink-0 rounded-2xl" />
          <span className="min-w-0 flex-1"><span className="block font-bold">Install the app</span><span className="block text-sm text-cream/75">On your home screen, with live alerts</span></span>
          <span className="rounded-full bg-action text-on-action px-4 py-2 text-sm font-bold">Install</span>
        </button>
      )}
      {(Object.keys(GROUPS) as Group[]).map((g, gi) => (
        <section key={g}>
          <h3 className="mb-2 px-1 text-sm font-bold text-palm">{GROUPS[g]}{g === 'day' && !liveNow ? <span className="font-semibold text-muted">, from 28 May</span> : null}</h3>
          {g === 'play' && <div className="mb-3"><TeamScore /></div>}
          <ul className="overflow-hidden rounded-3xl border border-line bg-paper">
            {FEATURES.filter(f => f.group === g).map((f, i) => (
              <motion.li key={f.to} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: gi * 0.05 + i * 0.03 }} className="border-t border-line first:border-t-0">
                <Link to={f.to} className="flex min-h-16 items-center gap-4 px-4 py-3 active:bg-cream">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-petal/60 text-palm"><Icon name={f.icon} className="size-[22px]" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-bold">{f.title}</span><span className="block text-sm text-muted">{f.blurb}</span></span>
                  <Icon name="arrow" className="size-5 shrink-0 text-action" />
                </Link>
              </motion.li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
