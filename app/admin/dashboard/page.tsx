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
    <main className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-serif text-gold">Dashboard</h2>
        <div className="space-x-4">
          <Link href="/admin/evento" className="px-4 py-2 border border-bone-dim text-bone-dim uppercase tracking-widest text-xs hover:bg-bone-dim hover:text-ink transition-colors">
            Configurar Evento
          </Link>
          <Link href="/admin/convites" className="px-4 py-2 border border-gold text-gold uppercase tracking-widest text-xs hover:bg-gold hover:text-ink transition-colors">
            Gerir Convites
          </Link>
        </div>
      </div>
      
      {!coupleData ? (
        <div className="bg-ink-soft border border-gold-soft p-8 text-center text-bone-dim">
          Bem-vindo! Precisa de configurar os detalhes do casamento antes de ver estatísticas.
          <br />
          <Link href="/admin/evento" className="text-gold mt-4 inline-block hover:underline">Configurar Evento agora</Link>
        </div>
      ) : (
        <StatsCards stats={stats} />
      )}
    </main>
  )
}

