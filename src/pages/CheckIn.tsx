import confetti from 'canvas-confetti'
import { motion } from 'motion/react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { DAYS } from '../config'
import { Couple } from '../components/Characters'
import { Sparkles } from '../components/Decor'
import { JoinGate } from '../components/JoinGate'
import { Btn, Card, Eyebrow, useToast } from '../components/ui'
import { guestToken, type Guest } from '../lib/guest'
import { sb } from '../lib/supabase'

/** Reached by scanning the QR at the venue entrance: #/checkin/<event>/<code> */
export default function CheckIn() {
  return <JoinGate why="Check-in">{g => <Arrive guest={g} />}</JoinGate>
}

function Arrive({ guest }: { guest: Guest }) {
  const { event = '', code = '' } = useParams()
  const toast = useToast()
  const [people, setPeople] = useState(2)
  const [done, setDone] = useState(false)
  const day = DAYS.find(d => d.id === event)
  async function go() {
    const { error } = await sb.rpc('checkin', { p_token: guestToken(), p_event: event, p_code: code, p_people: people })
    if (error) return toast(error.message.includes('code') ? 'This QR code isn’t valid. Ask at the welcome desk' : 'Could not check in, try again')
    setDone(true); navigator.vibrate?.([30, 50, 30])
    confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 }, colors: ['#d42a6b', '#c9a227', '#f2a93b', '#fbf6ee'] })
  }
  if (!day) return <p className="pt-20 text-center text-muted">This check-in link isn’t recognised.</p>
  return (
    <div className="pt-8">
      <Card className="night relative overflow-hidden text-center text-cream">
        <Sparkles count={16} />
        {done ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <Eyebrow className="text-gold">You’re here!</Eyebrow>
            <h1 className="mt-2 font-display text-4xl font-bold">Welcome, {guest.name}! 🎉</h1>
            <p className="mt-1 text-white/75">{guest.family} · {people} {people > 1 ? 'people' : 'person'} checked in</p>
            <div className="mx-auto mt-4 w-56"><Couple /></div>
            <p className="mt-2 font-hand text-2xl text-blush">So happy you made it</p>
            <div className="mt-4 grid grid-cols-2 gap-2"><Btn variant="gold" href="#/live">Live updates</Btn><Btn variant="ghost" href="#/photos">Add photos</Btn></div>
          </motion.div>
        ) : (
          <>
            <Eyebrow className="text-gold">{day.label}</Eyebrow>
            <h1 className="mt-2 font-display text-3xl font-bold">Check in to {day.title}</h1>
            <p className="mt-1 text-sm text-white/75">{guest.family}</p>
            <div className="mt-5 flex items-center justify-center gap-4">
              <button aria-label="Fewer" className="size-11 rounded-full border border-white/30 text-xl" onClick={() => setPeople(p => Math.max(1, p - 1))}>−</button>
              <div><motion.p key={people} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="font-display text-5xl font-bold text-gold">{people}</motion.p><p className="text-xs text-white/60">people with you</p></div>
              <button aria-label="More" className="size-11 rounded-full border border-white/30 text-xl" onClick={() => setPeople(p => Math.min(30, p + 1))}>+</button>
            </div>
            <Btn variant="gold" className="mt-6 w-full py-4 text-base" onClick={go}>We’ve arrived ✨</Btn>
          </>
        )}
      </Card>
    </div>
  )
}
