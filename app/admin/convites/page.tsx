import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import InviteTable from '@/components/admin/InviteTable'

export default async function AdminConvitesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/admin/login')

  const { data: coupleData } = await supabase
    .from('couples')
    .select('id')
    .eq('auth_user_id', user.id)
    .single()

  let invites: any[] = []
  
  if (coupleData) {
    const { data } = await supabase
      .from('invites')
      .select('id, code, guest_name, status, max_guests')
      .eq('couple_id', coupleData.id)
      .order('created_at', { ascending: false })
      
    if (data) invites = data
  }

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-serif text-gold">Convites</h2>
        <Link 
          href="/admin/convites/novo" 
          className="px-6 py-2 bg-gold text-ink uppercase tracking-widest text-sm hover:bg-gold-deep transition-colors"
        >
          + Novo Convite
        </Link>
      </div>
      
      {!coupleData ? (
        <div className="bg-ink-soft border border-gold-soft p-8 text-center text-bone-dim">
          Precisa de configurar os detalhes do casamento antes de criar convites.
          <br />
          <Link href="/admin/evento" className="text-gold mt-4 inline-block hover:underline">Configurar Evento</Link>
        </div>
      ) : (
        <InviteTable invites={invites} />
      )}
    </main>
  )
}
