import { useEffect, useRef, useState, type ReactNode } from 'react'
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js'
import { COUPLE, DAYS, VENUES } from '../config'
import { Couple, Hetansh, Shrishti } from './Characters'
import { googleCalendarUrl } from '../lib/calendar'
import { useCountdown } from './Decor'
import engagement from '../assets/engagement.jpeg'
import yacht from '../assets/yacht.jpeg'
import cafe from '../assets/cafe.jpeg'
import bandhani from '../assets/bandhani.jpeg'
import selfie from '../assets/selfie.jpeg'
import logoDark from '../assets/logo-dark.png'
import logoGold from '../assets/logo-gold.png'

// The wedding as a real flipbook magazine: drag a corner (or swipe) and the page curls.
// Built on page-flip (StPageFlip). One page on phones, two-page spreads on wider screens.

const Page = ({ children, hard, dark, n, className = '' }: { children: ReactNode; hard?: boolean; dark?: boolean; n?: number; className?: string }) => (
  <div className="page" data-density={hard ? 'hard' : 'soft'}>
    <div className={`relative h-full w-full overflow-hidden ${dark ? 'bg-ink text-cream' : 'paper text-ink'} ${className}`}>
      {children}
      {n !== undefined && <span className={`absolute bottom-3 ${n % 2 ? 'left-5' : 'right-5'} text-[10px] font-extrabold tracking-[.2em] ${dark ? 'text-cream/60' : 'text-muted'}`}>{String(n).padStart(2, '0')}</span>}
    </div>
  </div>
)
const Kicker = ({ children, light }: { children: ReactNode; light?: boolean }) => <p className={`kicker ${light ? 'text-cream/80' : 'text-rani'}`}>{children}</p>
const Go = ({ href, children }: { href: string; children: ReactNode }) =>
  <a href={href} className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[.16em] text-cream">{children} →</a>

function BackCover() {
  const c = useCountdown()
  return (
    <div className="flex h-full flex-col items-center justify-center p-6 text-center">
      <img src={logoGold} alt="HS" className="mb-2 w-32" />
      <Kicker light>Until we say “I do”</Kicker>
      <p className="mt-2 font-display text-[5.5rem] font-bold leading-none text-cream">{c.days}</p>
      <p className="kicker text-cream/60">days · {c.hours} hrs · {c.mins} min</p>
      <div className="mt-3 w-40"><Couple /></div>
      <p className="mt-4 font-display text-3xl font-bold">See you on</p>
      <p className="font-display text-4xl font-bold text-rani">29 · 05 · 2027</p>
    </div>
  )
}

export function MagazineBook() {
  const host = useRef<HTMLDivElement>(null)
  const book = useRef<PageFlip | null>(null)
  const [page, setPage] = useState(0)
  const [count, setCount] = useState(10)

  const tpl = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = host.current, src = tpl.current
    if (!el || !src) return
    // page-flip takes ownership of its DOM, so give it copies of the React-rendered pages.
    const box = document.createElement('div')
    src.querySelectorAll<HTMLElement>('.page').forEach(pg => box.appendChild(pg.cloneNode(true)))
    el.appendChild(box)
    const pf = new PageFlip(box, {
      width: 420, height: 600, size: 'stretch', minWidth: 280, maxWidth: 520, minHeight: 400, maxHeight: 760,
      showCover: true, usePortrait: true, mobileScrollSupport: true, flippingTime: 900, maxShadowOpacity: 0.45,
      drawShadow: true, autoSize: true, clickEventForward: true, swipeDistance: 25, showPageCorners: true,
    })
    pf.loadFromHTML(box.querySelectorAll<HTMLElement>('.page'))
    pf.on('flip', e => setPage(Number(e.data)))
    setCount(pf.getPageCount())
    book.current = pf
    // contents links inside the copies: <button data-flip="n">
    const onClick = (e: MouseEvent) => { const t = (e.target as HTMLElement).closest<HTMLElement>('[data-flip]'); if (t) { e.preventDefault(); pf.flip(Number(t.dataset.flip)) } }
    el.addEventListener('click', onClick)
    return () => { el.removeEventListener('click', onClick); try { pf.destroy() } catch { /* already gone */ } box.remove(); book.current = null }
  }, [])

  const toc: [string, number][] = [['Our story', 2], ['The two of us, in brief', 3], ['The dates', 4], ['The venue', 5], ['The families', 6], ['Play along', 7], ['The reply card', 8]]

  return (
    <div className="relative left-1/2 w-[min(980px,calc(100vw-24px))] -translate-x-1/2" data-noswipe>
      <div ref={host} className="mx-auto" />
      {/* hidden template: React renders the pages once; page-flip animates copies of them */}
      <div ref={tpl} hidden>
        {/* 1 · Cover */}
        <Page hard>
          <img src={engagement} alt="Hetansh and Shrishti" className="absolute inset-0 h-full w-full object-cover object-[50%_22%]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.45),transparent_32%,transparent_52%,rgba(0,0,0,.82))]" />
          <div className="absolute inset-x-0 top-0 p-5 text-cream">
            <div className="flex justify-between kicker text-cream/85"><span>Issue 01</span><span>May 2027 · Mumbai</span></div>
            <p className="mt-1 font-display text-[4.4rem] font-bold leading-[.85] tracking-tight">THE<br />SHAHS</p>
          </div>
          <img src={logoDark} alt="HS 29.05.2027" className="absolute right-3 top-[38%] size-24 rotate-[10deg] rounded-full border-2 border-[#d6b662] shadow-xl" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
            <p className="font-display text-[2.6rem] font-bold leading-[.92]">{COUPLE.groom}<br /><span className="italic font-normal text-rani">&amp;</span> {COUPLE.bride}</p>
            <p className="mt-1 font-hand text-2xl">are getting married</p>
            <p className="mt-3 border-t border-cream/40 pt-2 text-[11px] font-bold uppercase tracking-[.14em] text-cream/85">Inside · Our story · The Pilvai Pureblood test · Wedding bingo · Where to stay</p>
            <p className="mt-2 text-[11px] text-cream/70">Drag the corner to turn the page ↗</p>
          </div>
        </Page>

        {/* 2 · Contents */}
        <Page n={2}>
          <div className="flex h-full flex-col p-6">
            <Kicker>In this issue</Kicker>
            <p className="font-display text-[3.2rem] font-bold leading-none">Contents</p>
            <ul className="mt-6 space-y-3">
              {toc.map(([t, n]) => (
                <li key={t}><button data-flip={n} className="flex w-full items-baseline gap-2 text-left">
                  <span className="font-display text-xl font-bold">{t}</span>
                  <span className="flex-1 translate-y-[-3px] border-b-2 border-dotted border-ink/40" />
                  <span className="font-display text-xl font-bold text-rani">{String(n + 1).padStart(2, '0')}</span>
                </button></li>
              ))}
            </ul>
            <p className="mt-auto border-t border-ink/30 pt-3 text-sm text-ink-soft">Everything else, from chat to the photo album, lives in the menu below.</p>
          </div>
        </Page>

        {/* 3 · Our story */}
        <Page n={3}>
          <div className="flex h-full flex-col p-5">
            <Kicker>Feature</Kicker>
            <p className="font-display text-[2.3rem] font-bold leading-[.95]">Two Shahs,<br /><span className="italic font-normal">one story</span></p>
            <div className="mt-4 grid flex-1 grid-cols-5 grid-rows-2 gap-1.5">
              <img src={yacht} alt="" className="bloom col-span-3 row-span-2 h-full w-full object-cover" />
              <img src={cafe} alt="" className="bloom col-span-2 h-full w-full object-cover object-top" />
              <img src={bandhani} alt="" className="bloom col-span-2 h-full w-full object-cover object-top" />
            </div>
            <p className="mt-1 text-[11px] italic text-muted">Tap a photo to bring it to colour</p>
            <p className="mt-2 text-[13.5px] leading-snug"><span className="float-left mr-1.5 font-display text-5xl font-bold leading-[.8] text-rani">S</span>he binge-watches K-dramas and quotes Shinchan. He plays chess, never misses an F1 race and has backed Federer forever. One loves a cosy night in, the other will try any adventure once. Both are Pilvai purebloods, and somewhere between pizza, Japanese blue rice, long drives and a Virat century, it simply worked.</p>
          </div>
        </Page>

        {/* 4 · Profile Q&A */}
        <Page n={4}>
          <div className="relative flex h-full flex-col p-5">
            <Kicker>Profile</Kicker>
            <p className="font-display text-[2.1rem] font-bold leading-none">The two of us,<br />in brief</p>
            <dl className="mt-4 space-y-2.5 text-[13.5px]">
              {[['Comfort watch', 'Hers: Shinchan, any K-drama. His: an F1 race or a good book.'], ['Favourite food', 'Hers: Japanese blue rice. His: Lebanese food, pizza, and a sandwich for comfort.'], ['Sports', 'Virat & #18 for both. Federer & F1 for him.'], ['His kind of fun', 'Chess, long drives, new places, adventure sports. Scuba twice.'], ['House', 'Hufflepuff × Slytherin. It works.'], ['Roots', 'Gujarati Vaishnavs. Both Pilvai.']].map(([q, a]) => (
                <div key={q} className="border-b border-ink/15 pb-2"><dt className="kicker text-rani">{q}</dt><dd className="mt-0.5 font-display text-[15px] font-bold leading-snug">{a}</dd></div>
              ))}
            </dl>
            <div className="pointer-events-none absolute -bottom-4 -right-4 flex w-36 rotate-[-6deg] items-end drop-shadow-[0_6px_0_rgba(0,0,0,.08)]">
              <Hetansh pose="wave" className="w-1/2" /><Shrishti pose="heart" flip className="w-1/2" />
            </div>
          </div>
        </Page>

        {/* 5 · The dates */}
        <Page n={5}>
          <div className="flex h-full flex-col p-5">
            <Kicker>Save the dates</Kicker>
            {DAYS.map(d => (
              <div key={d.id} className="mt-3 flex items-start gap-3 border-t-2 border-ink pt-3">
                <span className="font-display text-[4.2rem] font-bold leading-[.8]">{d.date.slice(8)}</span>
                <div className="min-w-0">
                  <p className="kicker text-muted">May 2027 {d.tentative ? '· tentative' : ''}</p>
                  <p className="font-display text-xl font-bold leading-tight">{d.title}</p>
                  <p className="text-[13px] text-ink-soft">{VENUES[d.venue].name}</p>
                </div>
              </div>
            ))}
            <div className="mt-auto flex flex-wrap gap-2"><Go href={googleCalendarUrl(DAYS[DAYS.length - 1])}>Add to calendar</Go><Go href="#/schedule">Timings & rituals</Go></div>
          </div>
        </Page>

        {/* 6 · The venue */}
        <Page n={6}>
          <div className="flex h-full flex-col p-5">
            <Kicker>The venue</Kicker>
            <p className="font-display text-[2.3rem] font-bold leading-[.95]">{VENUES.flags.short}</p>
            <p className="mt-1 kicker text-muted">Evershine Mall · Malad West</p>
            <p className="mt-4 text-[14px] leading-snug">{VENUES.flags.address}</p>
            <ul className="mt-4 space-y-1.5 text-[13.5px]">{VENUES.flags.notes.map(n => <li key={n} className="border-b border-ink/15 pb-1.5">— {n}</li>)}</ul>
            <div className="mt-auto flex flex-wrap gap-2"><Go href={VENUES.flags.maps}>Directions</Go><Go href="#/travel">Where to stay</Go></div>
          </div>
        </Page>

        {/* 7 · The families */}
        <Page n={7}>
          <div className="relative flex h-full flex-col p-5">
            <Kicker>The families</Kicker>
            <p className="font-display text-[2.3rem] font-bold leading-[.95]">Same surname,<br /><span className="italic font-normal">same village</span></p>
            <p className="mt-3 text-[14px] leading-snug">Two Shah families from Pilvai, Gujarat. The elders checked the records: both bride and groom are certified Pilvai Purebloods. Are you?</p>
            <div className="mt-5 w-fit rotate-[-8deg] border-4 border-double border-maroon px-4 py-2 text-center font-extrabold uppercase leading-tight text-maroon">
              <span className="text-[10px] tracking-[.25em]">Certified</span><br /><span className="text-xl">Pilvai Pureblood</span>
            </div>
            <div className="mt-auto flex flex-wrap gap-2"><Go href="#/pureblood">Take the test</Go><Go href="#/family">Who’s who</Go></div>
          </div>
        </Page>

        {/* 8 · Play along */}
        <Page n={8}>
          <div className="flex h-full flex-col p-5">
            <Kicker>Play along</Kicker>
            <p className="font-display text-[2.3rem] font-bold leading-[.95]">Team Hetansh<br /><span className="italic font-normal text-rani">vs</span> Team Shrishti</p>
            <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
              {[['How well do you know us?', 'Ten questions, one leaderboard', '#/quiz'], ['Wedding bingo', 'Spot the moments on the day', '#/bingo'], ['Scavenger hunt', 'Snap it to score it', '#/hunt'], ['Time capsule', 'A letter we open in 2028', '#/capsule']].map(([t, s, h]) => (
                <li key={t}><a href={h} className="flex items-center justify-between py-2.5"><span><span className="block font-display text-lg font-bold leading-tight">{t}</span><span className="text-[12.5px] text-muted">{s}</span></span><span className="text-rani">→</span></a></li>
              ))}
            </ul>
          </div>
        </Page>

        {/* 9 · Reply card */}
        <Page n={9}>
          <div className="flex h-full items-center justify-center p-5">
            <div className="w-full border-2 border-dashed border-ink/60 p-5 text-center">
              <Kicker>Kindly reply</Kicker>
              <p className="font-display text-[3rem] font-bold leading-none">R.S.V.P.</p>
              <p className="mt-2 text-[14px]">by 31 March 2027</p>
              <img src={selfie} alt="" className="bloom mx-auto mt-4 aspect-square w-28 rotate-3 object-cover outline outline-4 outline-white drop-shadow" />
              <div className="mt-5 flex flex-col items-center gap-2"><Go href="#/rsvp">Fill the reply card</Go><a href="#/capsule" className="text-[12px] font-bold underline">or write us a letter</a></div>
            </div>
          </div>
        </Page>

        {/* 10 · Back cover */}
        <Page hard dark><BackCover /></Page>
      </div>

      {/* flipbook controls, like a PDF viewer */}
      <div className="mt-3 flex items-center justify-center gap-1 text-[11px] font-extrabold uppercase tracking-[.16em]">
        <button onClick={() => book.current?.flipPrev()} disabled={page === 0} className="px-3 py-2 disabled:opacity-30" aria-label="Previous page">‹ Prev</button>
        <span className="min-w-20 text-center tabular-nums text-muted">{String(page + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
        <button onClick={() => book.current?.flipNext()} disabled={page >= count - 1} className="px-3 py-2 disabled:opacity-30" aria-label="Next page">Next ›</button>
      </div>
    </div>
  )
}
