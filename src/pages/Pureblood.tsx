import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { BLOOD, HOUSES, PUREBLOOD_QUIZ, type Blood, type House } from '../config'
import { Sparkles } from '../components/Decor'
import { Btn, Card, Eyebrow, useToast, H3 } from '../components/ui'
import { sb } from '../lib/supabase'

type Result = { blood: Blood; house: House; name: string }
const SAVED = 'hs-pureblood'

function score(answers: (number | House)[]): { blood: Blood; house: House } {
  const bloodPts = answers.filter((a): a is number => typeof a === 'number').reduce((a, b) => a + b, 0) // 0..9
  const blood: Blood = bloodPts >= 8 ? 'pureblood' : bloodPts >= 5 ? 'half' : bloodPts >= 2 ? 'honorary' : 'bahaarwala'
  const votes: Record<string, number> = {}
  answers.filter((a): a is House => typeof a === 'string').forEach(h => (votes[h] = (votes[h] ?? 0) + 1))
  const top = Math.max(...Object.values(votes))
  const tied = (Object.keys(votes) as House[]).filter(h => votes[h] === top)
  return { blood, house: tied[Math.floor(Math.random() * tied.length)] }
}

export default function Pureblood() {
  const toast = useToast()
  const [step, setStep] = useState<'intro' | 'quiz' | 'sorting' | 'result'>('intro')
  const [name, setName] = useState('')
  const [qi, setQi] = useState(0)
  const [answers, setAnswers] = useState<(number | House)[]>([])
  const [result, setResult] = useState<Result | null>(() => { try { return JSON.parse(localStorage.getItem(SAVED) ?? 'null') } catch { return null } })
  const [standings, setStandings] = useState<Record<string, number>>({})

  const loadStandings = () => sb.rpc('house_standings').then(({ data }) =>
    setStandings(Object.fromEntries(((data ?? []) as { house: string; members: number }[]).map(r => [r.house, Number(r.members)]))))
  useEffect(() => { loadStandings() }, [])
  useEffect(() => { if (result && step === 'intro') setStep('result') }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function answer(v: number | House) {
    if (answers.length !== qi || step !== 'quiz') return // ignore taps on a card that is animating out
    const next = [...answers, v]
    setAnswers(next)
    if (qi < PUREBLOOD_QUIZ.length - 1) return setQi(qi + 1)
    setStep('sorting')
    const r = { ...score(next), name: name.trim() }
    setTimeout(async () => {
      setResult(r); localStorage.setItem(SAVED, JSON.stringify(r)); setStep('result')
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 }, colors: [HOUSES[r.house].color, '#c9a227', '#fbf6ee'] })
      await sb.rpc('submit_pureblood', { p_name: r.name, p_blood: r.blood, p_house: r.house })
      loadStandings()
    }, 2600)
  }

  const restart = () => { setAnswers([]); setQi(0); setStep('quiz') }
  const share = async () => {
    if (!result) return
    const text = `I'm a ${BLOOD[result.blood].title} of ${HOUSES[result.house].name} ${HOUSES[result.house].emoji}! Take the Pilvai Pureblood test for Hetansh & Shrishti's wedding:`
    try {
      if (navigator.share) await navigator.share({ title: 'Pilvai Pureblood Test', text, url: location.href })
      else { await navigator.clipboard.writeText(`${text} ${location.href}`); toast('Copied — paste it in the family group 😄') }
    } catch { /* user closed the share sheet */ }
  }

  const total = Object.values(standings).reduce((a, b) => a + b, 0)
  return (
    <div className="space-y-5 pt-6">
      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }}>
            <Card className="night relative overflow-hidden text-center text-cream">
              <Sparkles count={14} />
              <motion.div className="text-7xl" animate={{ rotate: [-8, 8, -8] }} transition={{ duration: 2.5, repeat: Infinity }}>🧪</motion.div>
              <Eyebrow className="mt-3 text-gold">The ancient test</Eyebrow>
              <h1 className="mt-2 font-display text-4xl font-bold leading-tight">Are you a Pilvai Pureblood?</h1>
              <p className="mx-auto mt-3 max-w-xs text-sm text-white/75">
                Legend says the true Purebloods of Pilvai can recite three generations of the family tree and never miss a garba step.
                Six questions will reveal your blood status — and your snack house.
              </p>
              <input value={name} onChange={e => setName(e.target.value)} maxLength={80} placeholder="Your name (for the certificate)"
                className="mt-5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-center text-cream placeholder:text-white/50" />
              <Btn variant="gold" className="mt-4 w-full py-4" onClick={() => setStep('quiz')}>Begin the test ✨</Btn>
            </Card>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div key={`q${qi}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60, pointerEvents: 'none' }} transition={{ type: 'spring', stiffness: 200, damping: 22 }}>
            <div className="mb-3 flex gap-1.5">
              {PUREBLOOD_QUIZ.map((_, i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= qi ? 'bg-rani' : 'bg-line'}`} />)}
            </div>
            <Card>
              <Eyebrow>Question {qi + 1} of {PUREBLOOD_QUIZ.length}</Eyebrow>
              <h2 className="mt-2 font-display text-2xl font-bold leading-snug">{PUREBLOOD_QUIZ[qi].q}</h2>
              <div className="mt-4 grid gap-2.5">
                {PUREBLOOD_QUIZ[qi].options.map((o, i) => (
                  <motion.button key={o.label} onClick={() => answer(o.value)}
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    whileHover={{ x: 4 }} whileTap={{ scale: 0.97 }}
                    className="rounded-2xl border border-line bg-cream px-4 py-3.5 text-left font-semibold hover:border-rani">
                    {o.label}
                  </motion.button>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {step === 'sorting' && (
          <motion.div key="sorting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="night relative grid min-h-[60vh] place-items-center overflow-hidden rounded-3xl text-center text-cream">
            <Sparkles count={20} />
            <div>
              <motion.div className="text-7xl" animate={{ rotate: 360, scale: [1, 1.3, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}>🌀</motion.div>
              <p className="mt-6 font-hand text-3xl">The elders are consulting the family tree…</p>
              <motion.p className="mt-2 text-sm text-white/60" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity }}>checking three generations of Pilvai records</motion.p>
            </div>
          </motion.div>
        )}

        {step === 'result' && result && (
          <motion.div key="result" initial={{ scale: 0.8, opacity: 0, rotate: -3 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 12 }}>
            {/* certificate */}
            <div className="relative overflow-hidden rounded-3xl border-[6px] border-double border-gold bg-paper px-6 pb-6 pt-16 text-center shadow-xl">
              <div className="absolute inset-0 opacity-[0.07]" style={{ background: `radial-gradient(circle, ${HOUSES[result.house].color} 0%, transparent 70%)` }} />
              <Eyebrow>Official certificate of</Eyebrow>
              <h2 className="mt-2 font-display text-[2rem] font-bold leading-tight text-maroon">{BLOOD[result.blood].title}</h2>
              {result.name && <p className="mt-2 font-hand text-3xl text-ink">awarded to {result.name}</p>}
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, -10, 10, 0] }} transition={{ delay: 0.4, type: 'spring' }}
                className="mx-auto mt-4 grid size-28 place-items-center rounded-full border-4 text-5xl shadow-inner" style={{ borderColor: HOUSES[result.house].color, background: `${HOUSES[result.house].color}22` }}>
                {HOUSES[result.house].emoji}
              </motion.div>
              <p className="mt-3 font-display text-2xl font-bold" style={{ color: HOUSES[result.house].color === '#f2c14e' ? '#8a6a1f' : HOUSES[result.house].color }}>{HOUSES[result.house].name}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-ink-soft">{HOUSES[result.house].trait}</p>
              <p className="mx-auto mt-3 max-w-xs text-sm italic text-muted">{BLOOD[result.blood].blurb}</p>
              <motion.div initial={{ scale: 2.5, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: -14 }} transition={{ delay: 0.9, type: 'spring', stiffness: 300, damping: 15 }}
                className="absolute right-3 top-3 rounded-lg border-2 border-maroon px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-maroon">
                Verified by<br />the elders
              </motion.div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Btn onClick={share}>Share 📣</Btn>
              <Btn variant="ghost" onClick={restart}>Retake</Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Card>
        <H3>House cup</H3>
        <h3 className="mt-1 font-display text-2xl font-bold">Which house rules the wedding?</h3>
        <div className="mt-4 space-y-3">
          {(Object.keys(HOUSES) as House[]).map(h => {
            const n = standings[h] ?? 0
            return (
              <div key={h}>
                <div className="flex justify-between text-sm font-bold"><span>{HOUSES[h].emoji} {HOUSES[h].name}</span><span className="text-muted">{n}</span></div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-cream">
                  <motion.div className="h-full rounded-full" style={{ background: HOUSES[h].color }} initial={{ width: 0 }} animate={{ width: total ? `${(n / total) * 100}%` : '0%' }} transition={{ type: 'spring', stiffness: 60 }} />
                </div>
              </div>
            )
          })}
        </div>
        {total === 0 && <p className="mt-3 text-center text-xs text-muted">No one sorted yet — be the first!</p>}
      </Card>
    </div>
  )
}
