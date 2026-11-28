import { AnimatePresence, motion } from 'motion/react'
import { HashRouter, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ToastProvider } from './components/ui'
import { StoryPlayer } from './components/Story'
import Intro, { INTRO_KEY } from './pages/Intro'
import Home from './pages/Home'
import Schedule from './pages/Schedule'
import Rsvp from './pages/Rsvp'
import Pureblood from './pages/Pureblood'
import CharacterSheet from './pages/CharacterSheet'
import Stickers from './pages/Stickers'
import Host from './pages/Host'
import Travel from './pages/Travel'
import FamilyTree from './pages/FamilyTree'
import Fun from './pages/Fun'
import Chat from './pages/Chat'
import Quiz from './pages/Quiz'
import Photos from './pages/Photos'
import Hunt from './pages/Hunt'
import Live from './pages/Live'
import CheckIn from './pages/CheckIn'
import Wall from './pages/Wall'
import { currentPhase } from './lib/phase'
import { useAnnouncements } from './lib/live'

type Tab = { to: string; icon: string; label: string; badge?: boolean }
// Tabs change as phases unlock (max 5).
function tabsFor(phase: number): Tab[] {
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
  const fullscreen = ['/', '/story', '/characters', '/stickers', '/wall'].includes(loc.pathname)
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} className={fullscreen ? '' : 'paper relative z-10 mx-auto min-h-dvh max-w-[560px] px-4 pb-28'}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
          onAnimationStart={() => window.scrollTo({ top: 0 })}>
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
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      {!fullscreen && loc.pathname !== '/host' && <TabBar />}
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
