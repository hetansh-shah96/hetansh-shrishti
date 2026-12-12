import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { COUPLE, SITE_URL, VENUES } from '../config'
import { Couple } from '../components/Characters'
import crest from '../assets/crest.webp'

// Hidden pages used to export images: #/og (WhatsApp/social preview 1200×630) and #/print-card (printable QR card).

export function OgCard() {
  return (
    <div id="og" className="paper relative flex h-[630px] w-[1200px] items-center gap-10 overflow-hidden px-20 text-ink">
      <div className="absolute inset-5 border-2 border-gold" /><div className="absolute inset-8 border border-gold/60" />
      <div className="relative z-10 flex-1">
        <p className="text-lg font-extrabold uppercase tracking-[.35em] text-gold-deep">Save the Date</p>
        <h1 className="mt-4 font-display text-[88px] font-bold leading-[0.95]">{COUPLE.bride}<br /><span className="gold-text italic font-normal">&amp;</span> {COUPLE.groom}</h1>
        <p className="mt-6 font-display text-5xl font-bold tracking-wide text-palm">29 · 05 · 2027</p>
        <p className="mt-2 text-2xl text-ink-soft">Mumbai · tap to open your invite 💌</p>
      </div>
      <img src={crest} alt="" className="relative z-10 w-[480px]" />
    </div>
  )
}

export function PrintCard() {
  const [qr, setQr] = useState('')
  useEffect(() => { QRCode.toDataURL(SITE_URL, { width: 600, margin: 1, color: { dark: '#12382f', light: '#fffefb' } }).then(setQr) }, [])
  // A6 portrait at 300dpi-ish proportions (105×148mm → 1240×1748px)
  return (
    <div id="card" className="relative flex h-[1748px] w-[1240px] flex-col items-center overflow-hidden bg-[#fbf8f3] px-24 py-20 text-center text-ink">
      <div className="absolute inset-8 rounded-[36px] border-[6px] border-double border-[#c9971f]" />
      <img src={crest} alt="" className="w-[400px]" />
      <p className="mt-2 text-2xl font-extrabold uppercase tracking-[.4em] text-[#80600f]">With love from the Shahs</p>
      <p className="mt-4 font-hand text-7xl text-[#b83254]">Save the Date</p>
      <h1 className="mt-4 font-display text-[124px] font-bold leading-[0.95]">{COUPLE.bride}<br /><span className="italic font-normal text-[#b83254]">&amp;</span> {COUPLE.groom}</h1>
      <div className="mt-6 w-[420px]"><Couple outfit="festive" hearts={false} /></div>
      <p className="mt-2 font-hand text-6xl text-[#42504a]">are getting married!</p>
      <p className="mt-4 text-3xl font-semibold text-[#66706a]">{VENUES.flags.name} · Malad, Mumbai</p>
      <div className="mt-auto flex items-center gap-12 rounded-[32px] border-2 border-[#e6d9c4] bg-white p-8 text-left">
        {qr && <img src={qr} alt="QR code to the wedding app" className="h-64 w-64" />}
        <div>
          <p className="font-display text-5xl font-bold">Scan me 📱</p>
          <p className="mt-3 max-w-md text-3xl leading-snug text-[#42504a]">Schedule, RSVP, travel desk & live updates from the big day</p>
          <p className="mt-4 text-xl text-[#66706a]">{SITE_URL.replace('https://', '')}</p>
        </div>
      </div>
    </div>
  )
}
