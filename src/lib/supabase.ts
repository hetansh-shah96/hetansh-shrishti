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
  return (data as Invite[])[0] ?? null
}
