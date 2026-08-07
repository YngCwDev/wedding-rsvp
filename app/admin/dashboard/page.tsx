import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-serif text-gold mb-8">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="p-6 bg-ink-soft border border-gold-soft">
          <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Total Convites</h3>
          <p className="text-3xl text-bone">--</p>
        </div>
        <div className="p-6 bg-ink-soft border border-gold-soft">
          <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Confirmados</h3>
          <p className="text-3xl text-bone">--</p>
        </div>
        <div className="p-6 bg-ink-soft border border-gold-soft">
          <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Pendentes</h3>
          <p className="text-3xl text-bone">--</p>
        </div>
        <div className="p-6 bg-ink-soft border border-gold-soft">
          <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Total Pessoas</h3>
          <p className="text-3xl text-bone">--</p>
        </div>
      </div>

      <p className="text-bone-dim">Para ver os dados reais, configure a base de dados Supabase e crie um casamento (couple) associado ao seu utilizador.</p>
    </main>
  )
}
