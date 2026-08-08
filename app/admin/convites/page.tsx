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
    <main className="px-4 md:px-8 py-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="font-serif text-bone text-4xl md:text-5xl mb-2">Lista de Convites</h2>
          <p className="text-bone-dim text-sm">Gerencie e acompanhe a lista de convidados para o evento.</p>
        </div>
        <Link
          href="/admin/convites/novo"
          className="flex-shrink-0 px-4 py-2 bg-gold text-ink text-[10px] uppercase tracking-[0.15em] hover:bg-gold-deep transition-colors"
        >
          + Novo
        </Link>
      </div>

      {!coupleData ? (
        <div className="bg-ink-soft border border-gold-soft/40 p-8 text-center space-y-4">
          <p className="text-bone-dim">
            Precisa de configurar os detalhes do casamento antes de criar convites.
          </p>
          <Link
            href="/admin/evento"
            className="inline-block px-6 py-3 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors"
          >
            Configurar Evento
          </Link>
        </div>
      ) : (
        <InviteTable invites={invites} />
      )}
    </main>
  )
}
