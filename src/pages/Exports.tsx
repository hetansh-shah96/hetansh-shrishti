import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { COUPLE, SITE_URL, VENUES } from '../config'
import { Couple } from '../components/Characters'
import { Sparkles, WaxSeal } from '../components/Decor'

// Hidden pages used to export images: #/og (WhatsApp/social preview 1200×630) and #/print-card (printable QR card).

export function OgCard() {
  return (
    <div id="og" className="night relative flex h-[630px] w-[1200px] items-center overflow-hidden px-20 text-cream">
      <Sparkles count={30} />
      <div className="relative z-10 flex-1">
        <p className="text-lg font-extrabold uppercase tracking-[.35em] text-gold">Save the Date</p>
        <h1 className="mt-4 font-display text-[96px] font-bold leading-[0.95]">{COUPLE.groom}<br /><span className="gold-text italic font-normal">&amp;</span> {COUPLE.bride}</h1>
        <p className="mt-6 font-display text-5xl font-bold tracking-wide text-gold">29 · 05 · 2027</p>
        <p className="mt-2 text-2xl text-white/80">Mumbai · tap to open your invite 💌</p>
      </div>
      <div className="relative z-10 w-[440px]"><Couple outfit="festive" /></div>
    </div>
  )
}

export function PrintCard() {
  const [qr, setQr] = useState('')
  useEffect(() => { QRCode.toDataURL(SITE_URL, { width: 600, margin: 1, color: { dark: '#3b0f3a', light: '#fffdf9' } }).then(setQr) }, [])
  // A6 portrait at 300dpi-ish proportions (105×148mm → 1240×1748px)
  return (
    <div id="card" className="relative flex h-[1748px] w-[1240px] flex-col items-center overflow-hidden bg-[#fbf6ee] px-24 py-20 text-center text-ink">
      <div className="absolute inset-8 rounded-[36px] border-[6px] border-double border-[#c9a227]" />
      <WaxSeal size={150} />
      <p className="mt-8 text-2xl font-extrabold uppercase tracking-[.4em] text-[#8a6a1f]">With love from the Shahs</p>
      <p className="mt-6 font-hand text-7xl text-[#d42a6b]">Save the Date</p>
      <h1 className="mt-4 font-display text-[124px] font-bold leading-[0.95]">{COUPLE.groom}<br /><span className="gold-text italic font-normal">&amp;</span> {COUPLE.bride}</h1>
      <p className="mt-6 font-hand text-6xl text-[#4a2f3b]">are getting married!</p>
      <div className="my-10 h-[3px] w-40 bg-[#c9a227]" />
      <p className="font-display text-7xl font-bold tracking-wide text-[#7a1631]">29 · 05 · 2027</p>
      <p className="mt-4 text-3xl font-semibold text-[#75606b]">{VENUES.flags.name} · Malad, Mumbai</p>
      <div className="mt-8 w-[560px]"><Couple outfit="festive" hearts={false} /></div>
      <div className="mt-auto flex items-center gap-12 rounded-[32px] border-2 border-[#e6d9c4] bg-white p-8 text-left">
        {qr && <img src={qr} alt="QR code to the wedding app" className="h-64 w-64" />}
        <div>
          <p className="font-display text-5xl font-bold">Scan me 📱</p>
          <p className="mt-3 max-w-md text-3xl leading-snug text-[#4a2f3b]">Schedule, RSVP, travel desk & live updates from the big day</p>
          <p className="mt-4 text-xl text-[#75606b]">{SITE_URL.replace('https://', '')}</p>
        </div>
      </div>
    </div>
  )
}
