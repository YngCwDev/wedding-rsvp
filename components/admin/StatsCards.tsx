export default function StatsCards({ stats }: { stats: any }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      <div className="p-6 bg-ink-soft border border-gold-soft">
        <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Total Convites</h3>
        <p className="text-3xl text-bone">{stats?.total || 0}</p>
      </div>
      <div className="p-6 bg-ink-soft border border-gold-soft">
        <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Confirmados</h3>
        <p className="text-3xl text-gold">{stats?.confirmados || 0}</p>
      </div>
      <div className="p-6 bg-ink-soft border border-gold-soft">
        <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Pendentes</h3>
        <p className="text-3xl text-bone">{stats?.pendentes || 0}</p>
      </div>
      <div className="p-6 bg-ink-soft border border-gold-soft">
        <h3 className="text-bone-dim uppercase tracking-wider text-sm mb-2">Total Pessoas Confirmadas</h3>
        <p className="text-3xl text-bone">{stats?.total_pessoas_confirmadas || 0}</p>
      </div>
    </div>
  )
}
