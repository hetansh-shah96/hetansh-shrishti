import { useCallback, useEffect, useState } from 'react'
import { sb } from './supabase'
import type { Team } from '../config'

export type Guest = { id: string; name: string; team: Team; family: string }
const TOKEN = 'hs-guest-token'
export const guestToken = () => localStorage.getItem(TOKEN) ?? ''
export const inviteCode = () => localStorage.getItem('hs-invite') ?? ''

/** Everyone gets the same link; replying gives this phone its own private code. */
export function saveReplied(code: string) {
  localStorage.setItem('hs-invite', code)
  localStorage.setItem('hs-replied', code)
}
/** True when the saved invite belongs to this phone (it replied, or typed the code), not just a forwarded link. */
export const isMine = () => !!inviteCode() && localStorage.getItem('hs-replied') === inviteCode()
export const forgetInvite = () => ['hs-invite', 'hs-replied', 'hs-client', 'hs-guest-token'].forEach(k => localStorage.removeItem(k))
/** Random id for this phone's first reply, so tapping Send twice on bad signal never counts twice. */
export function clientId() {
  let id = localStorage.getItem('hs-client')
  if (!id) { id = crypto.randomUUID(); localStorage.setItem('hs-client', id) }
  return id
}

/** Current guest on this phone (null = not joined yet, undefined = loading). */
export function useGuest() {
  const [guest, setGuest] = useState<Guest | null | undefined>(undefined)
  const refresh = useCallback(async () => {
    const t = guestToken()
    if (!t) return setGuest(null)
    const { data } = await sb.rpc('guest_me', { p_token: t })
    setGuest((data as Guest) ?? null)
  }, [])
  useEffect(() => { refresh() }, [refresh])
  const join = async (name: string, team: Team) => {
    const { data, error } = await sb.rpc('guest_join', { p_code: inviteCode(), p_name: name, p_team: team })
    if (error) throw error
    localStorage.setItem(TOKEN, (data as { token: string }).token)
    await refresh()
  }
  return { guest, join, refresh }
}

/** Shrink a photo to max 1600px JPEG before upload (keeps the free storage tier going). */
export async function compressImage(file: File, max = 1600, quality = 0.82): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('compress failed'))), 'image/jpeg', quality))
}

export const photoUrl = (path: string) => sb.storage.from('photos').getPublicUrl(path).data.publicUrl
