'use client'

interface StatsCardsProps {
  stats: {
    total: number
    confirmados: number
    pendentes: number
    recusados: number
    total_pessoas_confirmadas: number
  } | null
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const total = stats?.total || 0
  const confirmados = stats?.confirmados || 0
  const pendentes = stats?.pendentes || 0
  const recusados = stats?.recusados || 0
  const totalPessoas = stats?.total_pessoas_confirmadas || 0

  const pctConfirmados = total > 0 ? Math.round((confirmados / total) * 100) : 0
  const pctPendentes = total > 0 ? Math.round((pendentes / total) * 100) : 0
  const pctRecusados = total > 0 ? Math.round((recusados / total) * 100) : 0

  return (
    <div className="space-y-8">
      {/* 2x2 Stat cards grid — matching Stitch dashboard design */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">
        <div className="p-6 md:p-8 bg-ink-soft border border-gold-soft/40 text-center">
          <p className="font-sans text-bone-dim text-[10px] md:text-xs uppercase tracking-[0.2em] mb-3">Total Invites</p>
          <p className="font-serif text-bone text-4xl md:text-5xl">{total}</p>
        </div>
        <div className="p-6 md:p-8 bg-ink-soft border border-gold-soft/40 text-center">
          <p className="font-sans text-gold text-[10px] md:text-xs uppercase tracking-[0.2em] mb-3">Confirmed</p>
          <p className="font-serif text-gold text-4xl md:text-5xl">{totalPessoas}</p>
          <p className="text-bone-dim text-xs mt-1">(Guests)</p>
        </div>
        <div className="p-6 md:p-8 bg-ink-soft border border-gold-soft/40 text-center">
          <p className="font-sans text-bone-dim text-[10px] md:text-xs uppercase tracking-[0.2em] mb-3">Pending</p>
          <p className="font-serif text-bone text-4xl md:text-5xl">{pendentes}</p>
        </div>
        <div className="p-6 md:p-8 bg-ink-soft border border-gold-soft/40 text-center">
          <p className="font-sans text-bone-dim text-[10px] md:text-xs uppercase tracking-[0.2em] mb-3">Declined</p>
          <p className="font-serif text-bone text-4xl md:text-5xl">{recusados}</p>
        </div>
      </div>

      {/* Gold divider */}
      <div className="flex items-center justify-center gap-3 w-full max-w-[280px] mx-auto">
        <div className="h-px bg-gold-soft flex-1" />
        <span className="text-gold text-[10px]">◆</span>
        <div className="h-px bg-gold-soft flex-1" />
      </div>

      {/* RSVP Progress bar — matching Stitch design */}
      <div className="bg-ink-soft border border-gold-soft/40 p-6 md:p-8">
        <h3 className="font-serif text-bone text-2xl text-center mb-6">RSVP Progress</h3>

        {/* Progress bar */}
        <div className="w-full h-3 bg-ink rounded-full overflow-hidden flex">
          {pctConfirmados > 0 && (
            <div
              className="h-full bg-gold transition-all duration-700"
              style={{ width: `${pctConfirmados}%` }}
            />
          )}
          {pctPendentes > 0 && (
            <div
              className="h-full bg-bone-dim/40 transition-all duration-700"
              style={{ width: `${pctPendentes}%` }}
            />
          )}
          {pctRecusados > 0 && (
            <div
              className="h-full bg-bone-dim/20 transition-all duration-700"
              style={{ width: `${pctRecusados}%` }}
            />
          )}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold" />
            <span className="text-gold uppercase tracking-wider">Accepted ({pctConfirmados}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-bone-dim/40" />
            <span className="text-bone-dim uppercase tracking-wider">Pending ({pctPendentes}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-bone-dim/20" />
            <span className="text-bone-dim uppercase tracking-wider">Declined ({pctRecusados}%)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
