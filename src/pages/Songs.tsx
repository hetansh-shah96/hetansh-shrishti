import { motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { JoinGate } from '../components/JoinGate'
import { Icon } from '../components/Icon'
import { Btn, H2, useToast } from '../components/ui'
import { guestToken } from '../lib/guest'
import { usePoll } from '../lib/live'
import { sb } from '../lib/supabase'

type Song = { id: string; title: string; name: string; mine: boolean; votes: number; voted: boolean }
const MAX = 5

export default function Songs() {
  return <JoinGate why="DJ Night songs">{() => <SongList />}</JoinGate>
}

function SongList() {
  const toast = useToast()
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const [nonce, setNonce] = useState(0)
  // Show a tapped vote straight away; the next poll brings the real count.
  const [tapped, setTapped] = useState<Record<string, boolean>>({})
  const songs = usePoll(async () => {
    const r = await sb.rpc('songs_list', { p_token: guestToken() })
    if (r.error) throw r.error
    setTapped({})
    return (r.data ?? []) as Song[]
  }, 15000, [nonce])
  const mine = (songs ?? []).filter(s => s.mine).length
  const reload = () => setNonce(n => n + 1)

  async function add(e: FormEvent) {
    e.preventDefault()
    if (title.trim().length < 2 || busy) return
    setBusy(true)
    const { data, error } = await sb.rpc('song_add', { p_token: guestToken(), p_title: title })
    setBusy(false)
    if (error) return toast(error.message.includes('limit') ? `That’s your ${MAX} songs. Remove one to add another.` : 'Could not add that, please try again')
    setTitle(''); reload()
    toast(data === 'voted' ? 'Already on the list, so we added your vote' : 'Added to the list')
  }
  async function vote(s: Song, on: boolean) {
    setTapped(t => ({ ...t, [s.id]: on }))
    const { error } = await sb.rpc('song_vote', { p_token: guestToken(), p_id: s.id, p_on: on })
    if (error) { setTapped(t => ({ ...t, [s.id]: s.voted })); toast('Vote not saved, please try again') }
    else reload()
  }
  async function remove(s: Song) {
    const { error } = await sb.rpc('song_hide_own', { p_token: guestToken(), p_id: s.id })
    if (error) return toast('Could not remove that, please try again')
    reload()
  }

  return (
    <div className="space-y-5 pt-6">
      <div>
        <H2>DJ Night songs</H2>
        <p className="mt-1 text-[15px] text-ink-soft">Ask for a song and vote for the ones you’ll dance to. The DJ gets this list for 28 May.</p>
      </div>

      <form onSubmit={add}>
        <label htmlFor="song-title" className="mb-1 block text-sm font-bold">Song and artist</label>
        <div className="flex gap-2">
          <input id="song-title" value={title} onChange={e => setTitle(e.target.value)} maxLength={120} autoComplete="off" placeholder="e.g. Kala Chashma, Badshah"
            className="min-w-0 flex-1 rounded-xl border bg-paper px-3 py-3" />
          <Btn type="submit" disabled={title.trim().length < 2 || busy}>Add</Btn>
        </div>
        <p className="mt-1.5 text-xs text-muted">{mine} of your {MAX} songs added. Votes are unlimited.</p>
      </form>

      {!songs ? <p className="py-8 text-center text-sm text-muted">Loading the list…</p>
        : !songs.length ? <p className="rounded-3xl border border-line bg-paper px-5 py-10 text-center text-[15px] text-ink-soft">No songs yet. Add the first one above.</p>
        : (
          <ul className="overflow-hidden rounded-3xl border border-line bg-paper">
            {songs.map((s, i) => {
              const on = tapped[s.id] ?? s.voted
              const votes = s.votes + (on === s.voted ? 0 : on ? 1 : -1)
              return (
                <motion.li key={s.id} layout transition={{ duration: 0.2 }} className="flex min-h-16 items-center gap-3 border-t border-line px-4 py-2.5 first:border-t-0">
                  <span className="w-6 shrink-0 text-center font-display text-lg font-bold tabular-nums text-gold-deep">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="break-words font-bold leading-snug">{s.title}</p>
                    <p className="text-xs text-muted">{s.mine ? <>Your song<button onClick={() => remove(s)} className="ml-1 min-h-8 px-2 font-semibold underline">remove</button></> : `Asked by ${s.name}`}</p>
                  </div>
                  <button onClick={() => vote(s, !on)} aria-pressed={on} aria-label={`${on ? 'Take back your vote' : 'Vote'} for ${s.title}, ${votes} ${votes === 1 ? 'vote' : 'votes'}`}
                    className={`flex min-h-11 min-w-16 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 text-sm font-bold tabular-nums ${on ? 'border-action bg-action text-on-action' : 'border-line bg-paper text-palm'}`}>
                    <Icon name="heart" className="size-4" />{votes}
                  </button>
                </motion.li>
              )
            })}
          </ul>
        )}
    </div>
  )
}
