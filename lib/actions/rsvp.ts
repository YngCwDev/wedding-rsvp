'use server'

import { createClient } from '@/lib/supabase/server'
import { RsvpSchema } from '@/lib/utils/validators'
import { revalidatePath } from 'next/cache'

export async function submitRsvp(formData: FormData) {
  const supabase = await createClient()

  const data = {
    invite_id: formData.get('invite_id') as string,
    confirmed: formData.get('confirmed') === 'true',
    num_guests: parseInt(formData.get('num_guests') as string, 10) || 1,
    dietary_notes: formData.get('dietary_notes') as string || '',
    message: formData.get('message') as string || '',
    code: formData.get('code') as string,
  }

  const result = RsvpSchema.safeParse(data)

  if (!result.success) {
    return { error: 'Dados inválidos.' }
  }

  const { error: rsvpError } = await supabase.from('rsvps').insert({
    invite_id: result.data.invite_id,
    confirmed: result.data.confirmed,
    num_guests: result.data.num_guests,
    dietary_notes: result.data.dietary_notes,
    message: result.data.message,
  })

  if (rsvpError) {
    if (rsvpError.code === '23505') {
      return { error: 'RSVP já respondido para este convite.' }
    }
    return { error: 'Erro ao guardar RSVP.' }
  }

  // Update invite status
  await supabase
    .from('invites')
    .update({ status: result.data.confirmed ? 'confirmado' : 'recusado' })
    .eq('id', result.data.invite_id)

  revalidatePath(`/convite/${data.code}`)

  return { success: true }
}
