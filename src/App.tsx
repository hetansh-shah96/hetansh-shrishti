import { AnimatePresence, motion } from 'motion/react'
import { isMine } from './lib/guest'
import { Suspense } from 'react'
import { lazyRetry } from './lib/lazyRetry'
import { ErrorBoundary } from './components/ErrorBoundary'
import { HashRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { InviteCodeEntry } from './components/JoinGate'
import { ToastProvider } from './components/ui'
import { OfflineBanner } from './components/OfflineBanner'
import { InstallPrompt } from './components/InstallPrompt'
import { StoryPlayer } from './components/Story'
import Intro, { INTRO_KEY } from './pages/Intro'
import Home from './pages/Home'
const Schedule = lazyRetry(() => import('./pages/Schedule'))
const Rsvp = lazyRetry(() => import('./pages/Rsvp'))
const Pureblood = lazyRetry(() => import('./pages/Pureblood'))
const CharacterSheet = lazyRetry(() => import('./pages/CharacterSheet'))
const Stickers = lazyRetry(() => import('./pages/Stickers'))
const Host = lazyRetry(() => import('./pages/Host'))
const Travel = lazyRetry(() => import('./pages/Travel'))
const FamilyTree = lazyRetry(() => import('./pages/FamilyTree'))
const Fun = lazyRetry(() => import('./pages/Fun'))
const Chat = lazyRetry(() => import('./pages/Chat'))
const Quiz = lazyRetry(() => import('./pages/Quiz'))
const Photos = lazyRetry(() => import('./pages/Photos'))
const Hunt = lazyRetry(() => import('./pages/Hunt'))
const Live = lazyRetry(() => import('./pages/Live'))
const CheckIn = lazyRetry(() => import('./pages/CheckIn'))
const Wall = lazyRetry(() => import('./pages/Wall'))
const Songs = lazyRetry(() => import('./pages/Songs'))
const Capsule = lazyRetry(() => import('./pages/Capsule'))
const OgCard = lazyRetry(() => import('./pages/Exports').then(m => ({ default: m.OgCard })))
const PrintCard = lazyRetry(() => import('./pages/Exports').then(m => ({ default: m.PrintCard })))
import { currentPhase, datePhase } from './lib/phase'
import { DAYS, OPEN_ALL } from './config'
import monogram from './assets/monogram.webp'
import { useAnnouncements } from './lib/live'

/** Slim bar at the top of every guest screen: the couple's mark, and how long is left. */
function TopBar() {
  const today = new Date().toLocaleDateString('en-CA')
  const days = Math.round((Date.parse(DAYS[DAYS.length - 1].date) - Date.parse(today)) / 864e5)
  return (
    <header className="-mb-2 flex h-15 items-center justify-between border-b border-gold/35">
      <Link to="/home" aria-label="SH, go to Home" className="-ml-1 flex min-h-11 items-center px-1"><img src={monogram} alt="" width={361} height={344} className="h-9 w-auto" /></Link>
      <p className="text-right text-sm leading-tight"><span className="block font-bold text-palm">{days > 1 ? `${days} days to go` : days === 1 ? 'Tomorrow!' : days === 0 ? 'Today!' : 'Just married'}</span><span className="text-xs text-muted">29 May 2027, Mumbai</span></p>
    </header>
  )
}

type Tab = { to: string; icon: string; label: string; badge?: boolean }
// Tabs change as phases unlock (max 5).
function tabsFor(phase: number): Tab[] {
  if (OPEN_ALL && datePhase() < 4) return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/schedule', icon: '🗓️', label: 'Schedule' }, { to: '/rsvp', icon: '💌', label: 'RSVP' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/fun', icon: '🎉', label: 'More' }]
  if (phase >= 4) return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/live', icon: '📡', label: 'Live' }, { to: '/photos', icon: '📸', label: 'Photos' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/fun', icon: '🎉', label: 'More' }]
  if (phase >= 3) return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/schedule', icon: '🗓️', label: 'Schedule' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/travel', icon: '🚕', label: 'Travel' }, { to: '/fun', icon: '🎉', label: 'More' }]
  return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/schedule', icon: '🗓️', label: 'Schedule' }, { to: '/rsvp', icon: '💌', label: 'RSVP' }, { to: '/travel', icon: '🚕', label: 'Travel' }, { to: '/fun', icon: '🎉', label: 'More' }]
}

const ICONS: Record<string, string> = {
  '/home': 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  '/schedule': 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  '/rsvp': 'M3 6h18v12H3zM3 7l9 6 9-6',
  '/chat': 'M4 5h16v11H9l-5 4z',
  '/fun': 'M4 7h16M4 12h16M4 17h16',
  '/live': 'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10',
  '/photos': 'M4 7h4l2-2h4l2 2h4v12H4zM12 13m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  '/travel': 'M5 16l1-5h12l1 5M5 16h14v3H5zM7 19v2M17 19v2',
}

function TabBar() {
  const phase = currentPhase()
  const { unread } = useAnnouncements()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-center border-t border-ink/15 bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="flex w-full max-w-[560px]">
        {tabsFor(phase).map(t => (
          <NavLink key={t.to} to={t.to} className="relative flex flex-1 flex-col items-center gap-0.5 pb-2 pt-2.5 text-xs font-bold">
            {({ isActive }) => <>
              {isActive && <motion.span layoutId="tab-line" className="absolute inset-x-5 top-0 h-[3px] bg-action" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
              <svg viewBox="0 0 24 24" className={`size-6 ${isActive ? 'text-ink' : 'text-muted'}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[t.to] ?? ICONS['/fun']} /></svg>
              <span className={isActive ? 'text-ink' : 'text-muted'}>{t.label}</span>
              {t.badge && unread > 0 && phase >= 3 && <span className="absolute right-[24%] top-1.5 size-2 rounded-full bg-lotus" />}
            </>}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

function Shell() {
  const loc = useLocation()
  const nav = useNavigate()
  const fullscreen = ['/', '/story', '/characters', '/stickers', '/wall', '/og', '/print-card'].includes(loc.pathname)
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} className={fullscreen ? '' : 'paper relative z-10 mx-auto min-h-dvh max-w-[560px] px-4 pt-[env(safe-area-inset-top)] pb-[calc(7rem+env(safe-area-inset-bottom))]'}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
          onAnimationStart={() => window.scrollTo({ top: 0 })}>
          {!fullscreen && !/^\/(host|checkin)/.test(loc.pathname) && <TopBar />}
          <ErrorBoundary resetKey={loc.pathname}><Suspense fallback={<p className="pt-24 text-center font-display text-2xl text-ink">Loading…</p>}>
          {(() => { const routes = (
          <Routes location={loc}>
            <Route path="/" element={localStorage.getItem(INTRO_KEY) ? <Navigate to="/home" replace /> : <Intro />} />
            <Route path="/story" element={<StoryPlayer onDone={() => nav('/home')} />} />
            <Route path="/home" element={<Home />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/rsvp" element={<Rsvp />} />
            <Route path="/code" element={<CodePage />} />
            <Route path="/i/:code" element={<InviteEntry />} />
            <Route path="/i/:code/rsvp" element={<InviteEntry />} />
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
            <Route path="/songs" element={<Songs />} />
            <Route path="/capsule" element={<Capsule />} />
            <Route path="/og" element={<OgCard />} />
            <Route path="/print-card" element={<PrintCard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          ); return routes })()}
          </Suspense></ErrorBoundary>
        </motion.main>
      </AnimatePresence>
      {!fullscreen && loc.pathname !== '/host' && <TabBar />}
      {!fullscreen && !loc.pathname.startsWith('/host') && !loc.pathname.startsWith('/checkin') && <InstallPrompt />}
      <div className="status-bar" aria-hidden />
      <OfflineBanner />
    </>
  )
}

/** Open an earlier reply on a new phone, or in the iPhone app, which starts empty. */
function CodePage() {
  const go = useNavigate()
  return <InviteCodeEntry why="Open my reply" codeOnly onDone={() => go('/rsvp', { replace: true })} />
}

/** Personal invite link: show the envelope + story first, then land on their RSVP. A forwarded link never replaces this phone's own reply. */
function InviteEntry() {
  const loc = useLocation()
  const code = loc.pathname.split('/')[2]
  if (!isMine()) localStorage.setItem('hs-invite', code)
  return localStorage.getItem(INTRO_KEY) ? <Navigate to="/rsvp" replace /> : <Intro next="/rsvp" />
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
