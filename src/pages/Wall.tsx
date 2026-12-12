import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { COUPLE, TEAMS, SITE_URL } from '../config'
import { Couple } from '../components/Characters'
import { Sparkles } from '../components/Decor'
import { photoUrl } from '../lib/guest'
import monogram from '../assets/monogram.webp'
import { sb } from '../lib/supabase'

// Projector wall (#/wall): open on the venue laptop after signing in to the host console once.
type Feed = {
  photos: { path: string; caption: string | null; name: string | null }[]
  reactions: { id: number; emoji: string }[]; cursor: number
  status: { text: string; sub?: string } | null
  announcement: { title: string; body: string | null } | null
  teams: { groom: number; bride: number }
}

export default function Wall() {
  const key = localStorage.getItem('hs-host-key') ?? ''
  const [feed, setFeed] = useState<Feed | null>(null)
  const [denied, setDenied] = useState(false)
  const [i, setI] = useState(0)
  const [rain, setRain] = useState<{ id: number; e: string; x: number; d: number }[]>([])
  const cursor = useRef(0)

  useEffect(() => {
    let alive = true
    const tick = async () => {
      const { data, error } = await sb.rpc('wall_feed', { p_key: key, p_since: cursor.current })
      if (!alive) return
      if (error) return setDenied(true)
      const f = data as Feed
      if (cursor.current) setRain(r => [...r.slice(-60), ...f.reactions.map(x => ({ id: x.id, e: x.emoji, x: 4 + Math.random() * 92, d: 3 + Math.random() * 2 }))])
      cursor.current = f.cursor
      setFeed(f)
    }
    tick(); const t = setInterval(tick, 3000)
    return () => { alive = false; clearInterval(t) }
  }, [key])
  useEffect(() => { const t = setInterval(() => setI(n => n + 1), 7000); return () => clearInterval(t) }, [])

  if (denied || !key) return <div className="grid h-dvh place-items-center bg-peacock p-8 text-center text-cream"><p>Sign in to the host console on this device first (#/host), then open #/wall.</p></div>
  const photo = feed?.photos.length ? feed.photos[i % feed.photos.length] : null
  const g = feed?.teams.groom ?? 0, b = feed?.teams.bride ?? 0, pct = g + b ? (g / (g + b)) * 100 : 50

  return (
    <div className="night fixed inset-0 grid grid-cols-[1fr_34%] gap-6 overflow-hidden p-6 text-cream" onDoubleClick={() => document.documentElement.requestFullscreen?.().catch(() => {})}>
      <Sparkles count={30} />
      {/* slideshow */}
      <div className="relative overflow-hidden rounded-[32px] border-4 border-gold/60 bg-black/30">
        <AnimatePresence>
          {photo ? (
            <motion.img key={photo.path + i} src={photoUrl(photo.path)} alt="" className="absolute inset-0 h-full w-full object-contain"
              initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 1.2 }, scale: { duration: 7, ease: 'linear' } }} />
          ) : (
            <motion.div key="empty" className="absolute inset-0 grid place-items-center text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div><div className="mx-auto w-80"><Couple /></div><p className="mt-4 font-hand text-4xl text-petal">Your photos will appear here!</p></div>
            </motion.div>
          )}
        </AnimatePresence>
        {photo?.name && <p className="absolute bottom-4 left-4 rounded-full bg-black/50 px-4 py-2 text-xl font-bold">📸 {photo.name}{photo.caption ? ` · ${photo.caption}` : ''}</p>}
      </div>

      {/* side panel */}
      <div className="relative flex min-w-0 flex-col gap-5">
        <div className="text-center">
          <img src={monogram} alt="" className="mx-auto mb-2 w-28" />
          <h1 className="font-display text-5xl font-bold leading-none">{COUPLE.bride} <span className="gold-text italic font-normal">&amp;</span> {COUPLE.groom}</h1>
          <p className="mt-2 font-hand text-3xl text-petal">29 · 05 · 2027</p>
        </div>
        <div className="rounded-3xl bg-white/10 p-5 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[.3em] text-gold">Happening now</p>
          <AnimatePresence mode="wait"><motion.div key={feed?.status?.text ?? ''} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
            <p className="mt-2 font-display text-4xl font-bold">{feed?.status?.text ?? 'Welcome!'}</p>
            {feed?.status?.sub && <p className="mt-1 text-xl text-white/75">{feed.status.sub}</p>}
          </motion.div></AnimatePresence>
        </div>
        {feed?.announcement && (
          <div className="rounded-3xl bg-white/10 p-5"><p className="text-sm font-extrabold uppercase tracking-[.3em] text-gold">📣 Update</p>
            <p className="mt-1 text-2xl font-bold">{feed.announcement.title}</p>{feed.announcement.body && <p className="mt-1 line-clamp-3 text-lg text-white/75">{feed.announcement.body}</p>}</div>
        )}
        <div className="rounded-3xl bg-white/10 p-5">
          <div className="flex justify-between text-xl font-extrabold"><span>{TEAMS.groom.emoji} {g}</span><span className="text-sm uppercase tracking-widest text-gold">Team battle</span><span>{b} {TEAMS.bride.emoji}</span></div>
          <div className="mt-3 h-6 overflow-hidden rounded-full" style={{ background: TEAMS.bride.color }}><motion.div className="h-full" style={{ background: TEAMS.groom.color }} animate={{ width: `${pct}%` }} /></div>
        </div>
        <p className="mt-auto text-center text-lg text-white/70">Open the app → <b>Live</b> to send emoji up here<br /><span className="text-sm">{SITE_URL.replace('https://', '')}</span></p>
      </div>

      {/* emoji rain */}
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence>
          {rain.map(r => (
            <motion.span key={r.id} className="absolute bottom-0 text-6xl" style={{ left: `${r.x}%` }} initial={{ y: 80, opacity: 0 }} animate={{ y: '-105vh', opacity: [0, 1, 1, 0], rotate: [0, 15, -15, 0] }}
              transition={{ duration: r.d, ease: 'easeOut' }} onAnimationComplete={() => setRain(x => x.filter(y => y.id !== r.id))}>{r.e}</motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
