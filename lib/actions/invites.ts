'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { generateInviteCode } from '@/lib/utils/nanoid'

export async function createInvite(formData: FormData) {
  const supabase = await createClient()

  // Get current user's couple_id
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autorizado' }

  const { data: coupleData } = await supabase
    .from('couples')
    .select('id')
    .eq('auth_user_id', user.id)
    .single()

  if (!coupleData) return { error: 'Casamento não configurado' }

  const guestName = formData.get('guest_name') as string
  const type = formData.get('type') as 'liberal' | 'fechado'
  const maxGuests = formData.get('max_guests') ? parseInt(formData.get('max_guests') as string, 10) : 1
  const code = generateInviteCode()

  const { error } = await supabase.from('invites').insert({
    couple_id: coupleData.id,
    code,
    guest_name: guestName,
    type,
    max_guests: maxGuests,
  })

  if (error) {
    return { error: 'Erro ao criar convite.' }
  }

  revalidatePath('/admin/convites')
  revalidatePath('/admin/dashboard')

  return { success: true, code }
}

export async function deleteInvite(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('invites').delete().eq('id', id)
  
  if (error) return { error: 'Erro ao apagar convite.' }
  
  revalidatePath('/admin/convites')
  revalidatePath('/admin/dashboard')
  
  return { success: true }
}
