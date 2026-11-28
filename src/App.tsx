import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useRef, type TouchEvent } from 'react'
import { MAGAZINE, pageIndex, pageNo } from './lib/magazine'
import { HashRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ToastProvider } from './components/ui'
import { OfflineBanner } from './components/OfflineBanner'
import { StoryPlayer } from './components/Story'
import Intro, { INTRO_KEY } from './pages/Intro'
import Home from './pages/Home'
const Schedule = lazy(() => import('./pages/Schedule'))
const Rsvp = lazy(() => import('./pages/Rsvp'))
const Pureblood = lazy(() => import('./pages/Pureblood'))
const CharacterSheet = lazy(() => import('./pages/CharacterSheet'))
const Stickers = lazy(() => import('./pages/Stickers'))
const Host = lazy(() => import('./pages/Host'))
const Travel = lazy(() => import('./pages/Travel'))
const FamilyTree = lazy(() => import('./pages/FamilyTree'))
const Fun = lazy(() => import('./pages/Fun'))
const Chat = lazy(() => import('./pages/Chat'))
const Quiz = lazy(() => import('./pages/Quiz'))
const Photos = lazy(() => import('./pages/Photos'))
const Hunt = lazy(() => import('./pages/Hunt'))
const Live = lazy(() => import('./pages/Live'))
const CheckIn = lazy(() => import('./pages/CheckIn'))
const Wall = lazy(() => import('./pages/Wall'))
const Capsule = lazy(() => import('./pages/Capsule'))
const Bingo = lazy(() => import('./pages/Bingo'))
const LogoBoard = lazy(() => import('./pages/LogoBoard'))
const LogoBoard2 = lazy(() => import('./pages/LogoBoard2'))
const OgCard = lazy(() => import('./pages/Exports').then(m => ({ default: m.OgCard })))
const PrintCard = lazy(() => import('./pages/Exports').then(m => ({ default: m.PrintCard })))
import { currentPhase, datePhase } from './lib/phase'
import { OPEN_ALL } from './config'
import { useAnnouncements } from './lib/live'

type Tab = { to: string; icon: string; label: string; badge?: boolean }
// Tabs change as phases unlock (max 5).
function tabsFor(phase: number): Tab[] {
  if (OPEN_ALL && datePhase() < 4) return [{ to: '/home', icon: '🏠', label: 'Cover' }, { to: '/schedule', icon: '🗓️', label: 'Plan' }, { to: '/rsvp', icon: '💌', label: 'RSVP' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/fun', icon: '🎉', label: 'Contents' }]
  if (phase >= 4) return [{ to: '/home', icon: '🏠', label: 'Cover' }, { to: '/live', icon: '📡', label: 'Live' }, { to: '/photos', icon: '📸', label: 'Photos' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/fun', icon: '🎉', label: 'Contents' }]
  if (phase >= 3) return [{ to: '/home', icon: '🏠', label: 'Cover' }, { to: '/schedule', icon: '🗓️', label: 'Plan' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/travel', icon: '🚕', label: 'Travel' }, { to: '/fun', icon: '🎉', label: 'Contents' }]
  return [{ to: '/home', icon: '🏠', label: 'Cover' }, { to: '/schedule', icon: '🗓️', label: 'Plan' }, { to: '/rsvp', icon: '💌', label: 'RSVP' }, { to: '/travel', icon: '🚕', label: 'Travel' }, { to: '/fun', icon: '🎉', label: 'Contents' }]
}

function TabBar() {
  const phase = currentPhase()
  const { unread } = useAnnouncements()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-center bg-ink pb-[env(safe-area-inset-bottom)] text-cream">
      <div className="flex w-full max-w-[560px]">
        {tabsFor(phase).map(t => (
          <NavLink key={t.to} to={t.to} className="relative flex flex-1 justify-center py-3.5 text-[10.5px] font-extrabold uppercase tracking-[.2em]">
            {({ isActive }) => <>
              {isActive && <motion.span layoutId="tab-line" className="absolute inset-x-3 top-0 h-[3px] bg-rani" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
              <span className={isActive ? 'text-cream' : 'text-cream/50'}>{t.label}</span>
              {t.badge && unread > 0 && phase >= 3 && <span className="absolute right-[18%] top-2 size-1.5 rounded-full bg-rani" />}
            </>}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

/** Running header + folio footer, like a printed magazine page. */
function Folio({ idx, children }: { idx: number; children: React.ReactNode }) {
  const page = MAGAZINE[idx], prev = MAGAZINE[idx - 1], next = MAGAZINE[idx + 1]
  return (
    <>
      {idx > 0 && (
        <div className="flex items-baseline justify-between border-b border-ink/80 pb-2 pt-5">
          <span className="kicker text-ink">No. {pageNo(idx)} · {page.section}</span>
          <span className="kicker text-muted">Issue 01 · May 2027</span>
        </div>
      )}
      {children}
      <footer className="mt-12 flex items-center justify-between border-t border-ink/80 pt-3 text-[11px] font-bold uppercase tracking-[.18em] text-muted">
        {prev ? <Link to={prev.path} className="hover:text-rani">‹ {prev.title}</Link> : <span />}
        <span className="text-ink">p. {pageNo(idx)}</span>
        {next ? <Link to={next.path} className="text-right hover:text-rani">{next.title} ›</Link> : <span />}
      </footer>
    </>
  )
}

function Shell() {
  const loc = useLocation()
  const nav = useNavigate()
  const fullscreen = ['/', '/story', '/characters', '/stickers', '/wall', '/og', '/print-card', '/logo', '/logo2'].includes(loc.pathname)
  const idx = pageIndex(loc.pathname)
  const last = useRef(idx)
  const dir = idx >= 0 && last.current >= 0 ? Math.sign(idx - last.current) || 1 : 1
  last.current = idx
  const touch = useRef<{ x: number; y: number; ok: boolean } | null>(null)
  const onTouchStart = (e: TouchEvent) => {
    const el = e.target as HTMLElement
    const ok = idx >= 0 && !el.closest('input, textarea, select, .overflow-x-auto, [data-noswipe]')
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, ok }
  }
  const onTouchEnd = (e: TouchEvent) => {
    const t = touch.current; touch.current = null
    if (!t?.ok) return
    const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y
    if (Math.abs(dx) < 70 || Math.abs(dy) > 60) return
    const to = MAGAZINE[idx + (dx < 0 ? 1 : -1)]
    if (to) nav(to.path)
  }
  return (
    <>
      <div style={{ perspective: 1800 }}>
      <AnimatePresence mode="wait" custom={dir}>
        <motion.main key={loc.pathname} custom={dir} className={fullscreen ? '' : 'paper relative z-10 mx-auto min-h-dvh max-w-[560px] px-4 pb-28 shadow-[0_0_40px_rgba(0,0,0,.08)]'}
          variants={{
            enter: (d: number) => fullscreen ? { opacity: 0 } : { rotateY: d > 0 ? 62 : -62, opacity: 0.4, filter: 'brightness(.82)' },
            center: { rotateY: 0, opacity: 1, filter: 'brightness(1)' },
            leave: { opacity: 0, transition: { duration: 0.12 } },
          }}
          style={{ transformOrigin: dir > 0 ? 'left center' : 'right center' }}
          initial="enter" animate="center" exit="leave" transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.8 }}
          onAnimationStart={() => window.scrollTo({ top: 0 })} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <Suspense fallback={<p className="pt-24 text-center font-display text-2xl text-ink">Turning the page…</p>}>
          {(() => { const routes = (
          <Routes location={loc}>
            <Route path="/" element={localStorage.getItem(INTRO_KEY) ? <Navigate to="/home" replace /> : <Intro />} />
            <Route path="/story" element={<StoryPlayer onDone={() => nav('/home')} />} />
            <Route path="/home" element={<Home />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/rsvp" element={<Rsvp />} />
            <Route path="/i/:code" element={<InviteEntry />} />
            <Route path="/i/:code/rsvp" element={<Rsvp />} />
            <Route path="/pureblood" element={<Pureblood />} />
            <Route path="/characters" element={<CharacterSheet />} />
            <Route path="/stickers" element={<Stickers />} />
            <Route path="/host" element={<Host />} />
            <Route path="/travel" element={<Travel />} />
            <Route path="/family" element={<FamilyTree />} />
            <Route path="/fun" element={<Fun />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/hunt" element={<Hunt />} />
            <Route path="/live" element={<Live />} />
            <Route path="/checkin/:event/:code" element={<CheckIn />} />
            <Route path="/wall" element={<Wall />} />
            <Route path="/capsule" element={<Capsule />} />
            <Route path="/bingo" element={<Bingo />} />
            <Route path="/logo" element={<LogoBoard />} />
            <Route path="/logo2" element={<LogoBoard2 />} />
            <Route path="/og" element={<OgCard />} />
            <Route path="/print-card" element={<PrintCard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          ); return idx >= 0 ? <Folio idx={idx}>{routes}</Folio> : routes })()}
          </Suspense>
        </motion.main>
      </AnimatePresence>
      </div>
      {!fullscreen && loc.pathname !== '/host' && <TabBar />}
      <OfflineBanner />
    </>
  )
}

/** Personal invite link: show the envelope + story first, then land on their RSVP. */
function InviteEntry() {
  const loc = useLocation()
  const code = loc.pathname.split('/')[2]
  localStorage.setItem('hs-invite', code)
  return localStorage.getItem(INTRO_KEY) ? <Navigate to={`/i/${code}/rsvp`} replace /> : <Intro next={`/i/${code}/rsvp`} />
}

export default function App() {
  return (
    <ToastProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </ToastProvider>
  )
}
