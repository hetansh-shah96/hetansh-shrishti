import { compressImage, guestToken } from './guest'
import { sb } from './supabase'

/** Compress → get an upload ticket → upload to storage → register the photo. */
export async function uploadPhoto(file: File, opts: { album: string; caption?: string; huntTask?: string; huntPoints?: number }) {
  const blob = await compressImage(file)
  const { data: ticket, error: e1 } = await sb.rpc('photo_ticket', { p_token: guestToken() })
  if (e1) throw e1
  const path = `t/${ticket}/${crypto.randomUUID()}.jpg`
  const { error: e2 } = await sb.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg', upsert: false })
  if (e2) throw e2
  const { error: e3 } = await sb.rpc('photo_add', {
    p_token: guestToken(), p_ticket: ticket, p_path: path, p_album: opts.album, p_caption: opts.caption ?? null,
    p_hunt_task: opts.huntTask ?? null, p_hunt_points: opts.huntPoints ?? 0,
  })
  if (e3) throw e3
}
