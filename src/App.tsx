import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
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
  if (OPEN_ALL && datePhase() < 4) return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/schedule', icon: '🗓️', label: 'Schedule' }, { to: '/rsvp', icon: '💌', label: 'RSVP' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/fun', icon: '🎉', label: 'Fun' }]
  if (phase >= 4) return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/live', icon: '📡', label: 'Live' }, { to: '/photos', icon: '📸', label: 'Photos' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/fun', icon: '🎉', label: 'Fun' }]
  if (phase >= 3) return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/schedule', icon: '🗓️', label: 'Schedule' }, { to: '/chat', icon: '💬', label: 'Chat', badge: true }, { to: '/travel', icon: '🚕', label: 'Travel' }, { to: '/fun', icon: '🎉', label: 'Fun' }]
  return [{ to: '/home', icon: '🏠', label: 'Home' }, { to: '/schedule', icon: '🗓️', label: 'Schedule' }, { to: '/rsvp', icon: '💌', label: 'RSVP' }, { to: '/travel', icon: '🚕', label: 'Travel' }, { to: '/fun', icon: '🎉', label: 'Fun' }]
}

function TabBar() {
  const phase = currentPhase()
  const { unread } = useAnnouncements()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-center border-t border-line bg-paper/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
      {tabsFor(phase).map(t => (
        <NavLink key={t.to} to={t.to} className="relative flex max-w-28 flex-1 flex-col items-center py-2 text-[11px] font-bold">
          {({ isActive }) => <>
            {isActive && <motion.span layoutId="tab-pill" className="absolute inset-x-3 inset-y-1 rounded-2xl bg-blush/60" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <motion.span className="relative text-xl" animate={{ scale: isActive ? 1.15 : 1, y: isActive ? -1 : 0 }}>{t.icon}</motion.span>
            <span className={`relative ${isActive ? 'text-maroon' : 'text-muted'}`}>{t.label}</span>
            {t.badge && unread > 0 && phase >= 3 && <span className="absolute right-[22%] top-1 rounded-full bg-rani px-1.5 text-[10px] text-white">{unread}</span>}
          </>}
        </NavLink>
      ))}
    </nav>
  )
}

function Shell() {
  const loc = useLocation()
  const nav = useNavigate()
  const fullscreen = ['/', '/story', '/characters', '/stickers', '/wall', '/og', '/print-card', '/logo', '/logo2'].includes(loc.pathname)
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} className={fullscreen ? '' : 'paper relative z-10 mx-auto min-h-dvh max-w-[560px] px-4 pb-28'}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
          onAnimationStart={() => window.scrollTo({ top: 0 })}>
          <Suspense fallback={<p className="pt-24 text-center font-hand text-2xl text-rani">Loading…</p>}>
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
          </Suspense>
        </motion.main>
      </AnimatePresence>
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
