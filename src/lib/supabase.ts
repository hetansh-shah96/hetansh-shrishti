import { createClient } from '@supabase/supabase-js'
import { SUPABASE } from '../config'

export const sb = createClient(SUPABASE.url, SUPABASE.key, { auth: { persistSession: false } })

export type InviteRsvp = {
  name: string; phone: string | null; events: Record<string, { coming: boolean; count: number }>
  dietary: string | null; coming_from: string | null; message: string | null; song: string | null
}
export type Invite = { display_name: string; side: string; events: string[]; max_guests: number; rsvp: InviteRsvp | null }

export async function getInvite(code: string): Promise<Invite | null> {
  const { data, error } = await sb.rpc('get_invite', { p_code: code })
  if (error) throw error
  const inv = (data as Invite[])[0] ?? null
  // The saved invite was cleared by the hosts: forget it, so this phone can RSVP fresh instead of being stuck.
  if (!inv && localStorage.getItem('hs-invite') === code) ['hs-invite', 'hs-replied', 'hs-client', 'hs-guest-token'].forEach(k => localStorage.removeItem(k))
  return inv
}
