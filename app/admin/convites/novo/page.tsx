import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import InviteForm from '@/components/admin/InviteForm'

export default async function NovoConvitePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/admin/login')

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <InviteForm />
    </main>
  )
}
