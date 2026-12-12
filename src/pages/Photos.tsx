import { motion, AnimatePresence } from 'motion/react'
import { Icon } from '../components/Icon'
import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ALBUMS, TEAMS, type Team } from '../config'
import { JoinGate } from '../components/JoinGate'
import { Btn, LockedPage, useToast } from '../components/ui'
import { guestToken, photoUrl, type Guest } from '../lib/guest'
import { usePoll } from '../lib/live'
import { fmtDate, isUnlocked, phaseInfo } from '../lib/phase'
import { sb } from '../lib/supabase'
import { uploadPhoto } from '../lib/upload'

export type Photo = { id: string; path: string; album: string; caption: string | null; hunt_task: string | null; created_at: string; name: string | null; team: Team | null; mine: boolean; likes: number; liked: boolean }

export default function Photos() {
  if (!isUnlocked(4)) return <LockedPage emoji="📸" title="Live photo albums" when={fmtDate(phaseInfo(4).unlock)} teaser="Everyone’s photos from every event in one place: upload from your camera, like your favourites, download the best." />
  return <JoinGate why="Photo albums">{g => <Gallery guest={g} />}</JoinGate>
}

function Gallery({ guest }: { guest: Guest }) {
  const toast = useToast()
  const [album, setAlbum] = useState<string | null>(null)
  const [mineOnly, setMineOnly] = useState(false)
  const [uploadTo, setUploadTo] = useState<string>('Candid')
  const [busy, setBusy] = useState<{ done: number; total: number } | null>(null)
  const [nonce, setNonce] = useState(0)
  const [open, setOpen] = useState<Photo | null>(null)
  const cam = useRef<HTMLInputElement>(null), lib = useRef<HTMLInputElement>(null)
  const photos = usePoll(async () => ((await sb.rpc('photo_list', { p_token: guestToken(), p_album: album })).data ?? []) as Photo[], 15000, [album, nonce])
  const shown = (photos ?? []).filter(p => !mineOnly || p.mine)

  async function onFiles(files: FileList | null) {
    if (!files?.length) return
    const list = [...files].slice(0, 20)
    setBusy({ done: 0, total: list.length })
    let ok = 0
    for (const f of list) {
      try { await uploadPhoto(f, { album: uploadTo }); ok++ } catch { /* keep going */ }
      setBusy(b => b && { ...b, done: b.done + 1 })
    }
    setBusy(null); setNonce(n => n + 1)
    toast(ok === list.length ? `Uploaded ${ok} photo${ok > 1 ? 's' : ''} to ${uploadTo} 📸` : `Uploaded ${ok} of ${list.length}. Try the rest again`)
  }

  return (
    <div className="pt-5">
      <div className="flex items-end justify-between"><div><h2 className="font-display text-3xl font-bold">Photo albums</h2></div>
        <span className="text-xs text-muted">{photos?.length ?? 0} photos</span></div>

      {/* upload */}
      <div className="mt-4 rounded-3xl border border-line bg-paper p-3">
        <div className="flex items-center gap-2">
          <label htmlFor="up-album" className="text-xs font-bold text-ink-soft">Add to</label>
          <select id="up-album" value={uploadTo} onChange={e => setUploadTo(e.target.value)} className="flex-1 rounded-xl border border-line bg-white px-2 py-2 text-sm font-semibold">
            {ALBUMS.filter(a => a !== 'Scavenger Hunt').map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Btn onClick={() => cam.current?.click()} disabled={!!busy}><Icon name="camera" className="size-[18px]" />Camera</Btn>
          <Btn variant="ghost" onClick={() => lib.current?.click()} disabled={!!busy}>Gallery</Btn>
        </div>
        <input ref={cam} type="file" accept="image/*" capture="environment" hidden onChange={e => { onFiles(e.target.files); e.target.value = '' }} />
        <input ref={lib} type="file" accept="image/*" multiple hidden onChange={e => { onFiles(e.target.files); e.target.value = '' }} />
        {busy && (
          <div className="mt-2"><div className="h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-action" animate={{ width: `${(busy.done / busy.total) * 100}%` }} /></div>
            <p className="mt-1 text-center text-xs text-muted">Uploading {busy.done}/{busy.total}…</p></div>
        )}
      </div>

      {/* filters */}
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2">
        {[null, ...ALBUMS].map(a => (
          <button key={a ?? 'all'} onClick={() => setAlbum(a)} className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold ${album === a ? 'border-action bg-action text-on-action' : 'border-line bg-paper'}`}>{a ?? 'All'}</button>
        ))}
        <button onClick={() => setMineOnly(m => !m)} className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold ${mineOnly ? 'border-action bg-action text-on-action' : 'border-line bg-paper'}`}>Mine</button>
      </div>

      <div className="mt-1 grid grid-cols-3 gap-1 overflow-hidden rounded-2xl">
        {shown.map((p, i) => (
          <motion.button key={p.id} onClick={() => setOpen(p)} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i, 20) * 0.02 }}
            className="relative aspect-square overflow-hidden bg-line">
            <img src={photoUrl(p.path)} alt={p.caption ?? `Photo by ${p.name}`} loading="lazy" className="h-full w-full object-cover" />
            {p.likes > 0 && <span className="absolute bottom-1 right-1 rounded-full bg-black/45 px-1.5 text-xs font-bold text-white">❤️ {p.likes}</span>}
          </motion.button>
        ))}
      </div>
      {photos && !shown.length && <p className="py-12 text-center text-sm text-muted">No photos here yet. Be the first to add one!</p>}
      <p className="mt-3 text-center text-xs text-muted">You can remove your own photos. Only Shrishti & Hetansh can hide or move others’.</p>

      {createPortal(<AnimatePresence>{open && <Lightbox key={open.id} photo={open} guest={guest} onClose={changed => { setOpen(null); if (changed) setNonce(n => n + 1) }} />}</AnimatePresence>, document.body)}
    </div>
  )
}

function Lightbox({ photo, onClose }: { photo: Photo; guest: Guest; onClose: (changed: boolean) => void }) {
  const toast = useToast()
  const [liked, setLiked] = useState(photo.liked)
  const [likes, setLikes] = useState(photo.likes)
  const [confirm, setConfirm] = useState(false)
  const like = async () => {
    setLiked(!liked); setLikes(l => l + (liked ? -1 : 1)); navigator.vibrate?.(15)
    const { error } = await sb.rpc('photo_like', { p_token: guestToken(), p_id: photo.id })
    if (error) { setLiked(liked); setLikes(photo.likes) }
  }
  const remove = async () => {
    const { error } = await sb.rpc('photo_remove_own', { p_token: guestToken(), p_id: photo.id })
    if (error) return toast('Could not remove, try again')
    toast('Removed. Ask Shrishti or Hetansh if you need it back'); onClose(true)
  }
  return (
    <motion.div className="fixed inset-0 z-[70] flex flex-col bg-black/95 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="flex items-center justify-between p-4">
        <p className="text-sm"><b>{photo.name ?? 'Guest'}</b> {photo.team && TEAMS[photo.team].emoji} <span className="text-white/60">· {photo.album}</span></p>
        <button onClick={() => onClose(liked !== photo.liked)} className="grid size-11 place-items-center rounded-full bg-white/15 text-lg font-bold" aria-label="Close">✕</button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-2" onDoubleClick={like}>
        <motion.img src={photoUrl(photo.path)} alt={photo.caption ?? ''} className="max-h-full max-w-full rounded-lg object-contain" initial={{ scale: 0.92 }} animate={{ scale: 1 }} />
      </div>
      {photo.caption && <p className="px-4 pt-2 text-center text-sm text-white/80">{photo.caption}</p>}
      <div className="flex items-center justify-center gap-3 p-4 pb-8">
        <motion.button whileTap={{ scale: 1.3 }} onClick={like} className="rounded-full bg-white/15 px-4 py-2.5 font-bold">{liked ? '❤️' : '🤍'} {likes}</motion.button>
        <a href={photoUrl(photo.path)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/15 px-4 py-2.5 font-bold"><Icon name="download" className="size-[18px]" />Save</a>
        {photo.mine && (confirm
          ? <button onClick={remove} className="rounded-full bg-lotus px-4 py-2.5 font-bold text-white">Yes, remove</button>
          : <button onClick={() => setConfirm(true)} className="min-h-11 rounded-full bg-white/15 px-4 py-2.5 font-bold">Remove</button>)}
      </div>
    </motion.div>
  )
}
