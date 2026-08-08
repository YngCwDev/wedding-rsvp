import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CoupleSettingsForm from '@/components/admin/CoupleSettingsForm'

export default async function AdminEventoPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/admin/login')

  const { data: couple } = await supabase
    .from('couples')
    .select('*')
    .eq('auth_user_id', user.id)
    .single()

  return (
    <main className="p-8 max-w-6xl mx-auto flex flex-col items-center">
      <CoupleSettingsForm couple={couple} />
    </main>
  )
}
