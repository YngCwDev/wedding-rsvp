'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateCouple(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autorizado' }

  const brideName = formData.get('bride_name') as string
  const groomName = formData.get('groom_name') as string
  const story = formData.get('story') as string
  const eventDate = formData.get('event_date') as string
  const eventLocation = formData.get('event_location') as string
  const eventAddress = formData.get('event_address') as string
  const messageTemplate = formData.get('message_template') as string

  // UPSERT: since a user might not have a couple record yet
  const { error } = await supabase.from('couples').upsert(
    {
      auth_user_id: user.id,
      bride_name: brideName,
      groom_name: groomName,
      story,
      event_date: eventDate,
      event_location: eventLocation,
      event_address: eventAddress,
      message_template: messageTemplate,
    },
    { onConflict: 'auth_user_id' }
  )

  if (error) {
    return { error: 'Erro ao atualizar dados do evento.' }
  }

  revalidatePath('/admin/evento')
  return { success: true }
}
