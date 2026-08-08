import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import StatsCards from '@/components/admin/StatsCards'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  const { data: coupleData } = await supabase
    .from('couples')
    .select('id')
    .eq('auth_user_id', user.id)
    .single()

  let stats = null
  if (coupleData) {
    const { data } = await supabase
      .from('invite_stats')
      .select('*')
      .eq('couple_id', coupleData.id)
      .single()
    stats = data
  }

  return (
    <main className="px-4 md:px-8 py-8 max-w-2xl mx-auto">
      <div className="mb-10">
        <h2 className="font-serif text-bone text-4xl md:text-5xl mb-2">Overview</h2>
        <p className="text-bone-dim text-sm">Current RSVP status and guest metrics.</p>
      </div>

      {!coupleData ? (
        <div className="bg-ink-soft border border-gold-soft/40 p-8 text-center space-y-4">
          <p className="text-bone-dim">
            Bem-vindo! Precisa de configurar os detalhes do casamento antes de ver estatísticas.
          </p>
          <Link
            href="/admin/evento"
            className="inline-block px-6 py-3 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors"
          >
            Configurar Evento
          </Link>
        </div>
      ) : (
        <StatsCards stats={stats} />
      )}
    </main>
  )
}
