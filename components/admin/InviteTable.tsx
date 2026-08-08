'use client'

import { useState } from 'react'
import { deleteInvite } from '@/lib/actions/invites'

interface Invite {
  id: string
  code: string
  guest_name: string
  status: 'pendente' | 'confirmado' | 'recusado'
  max_guests: number | null
}

const STATUS_TABS = ['todos', 'confirmado', 'pendente', 'recusado'] as const
type StatusTab = typeof STATUS_TABS[number]

export default function InviteTable({ invites }: { invites: Invite[] }) {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState<StatusTab>('todos')

  const filteredInvites = invites.filter(i => {
    const matchSearch = i.guest_name.toLowerCase().includes(search.toLowerCase()) || i.code.toLowerCase().includes(search.toLowerCase())
    const matchFilter = activeTab === 'todos' || i.status === activeTab
    return matchSearch && matchFilter
  })

  // Count per status
  const counts = {
    todos: invites.length,
    confirmado: invites.filter(i => i.status === 'confirmado').length,
    pendente: invites.filter(i => i.status === 'pendente').length,
    recusado: invites.filter(i => i.status === 'recusado').length,
  }

  const tabLabels: Record<StatusTab, string> = {
    todos: 'Todos',
    confirmado: 'Confirmados',
    pendente: 'Pendentes',
    recusado: 'Recusados',
  }

  async function handleDelete(id: string) {
    if (confirm('Tem a certeza que deseja apagar este convite?')) {
      await deleteInvite(id)
    }
  }

  const copyLink = (code: string) => {
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/convite/${code}`
    navigator.clipboard.writeText(url)
  }

  const statusBadgeClasses = (status: Invite['status']) => {
    switch (status) {
      case 'confirmado':
        return 'bg-gold/20 text-gold border-gold/30'
      case 'recusado':
        return 'bg-error/20 text-error border-error/30'
      case 'pendente':
      default:
        return 'bg-bone-dim/15 text-bone-dim border-bone-dim/30'
    }
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-bone-dim/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Buscar convidado ou código..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-ink-soft border border-gold-soft/40 py-3 pl-11 pr-4 text-bone text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-bone-dim/40"
        />
      </div>

      {/* Filter tabs — horizontal scroll on mobile */}
      <div className="flex gap-0 overflow-x-auto border-b border-gold-soft/20 -mx-2 px-2">
        {STATUS_TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-shrink-0 px-4 py-3 text-[10px] uppercase tracking-[0.2em] font-sans transition-colors border-b-2 ${
              activeTab === tab
                ? 'text-gold border-gold'
                : 'text-bone-dim border-transparent hover:text-bone'
            }`}
          >
            {tabLabels[tab]} ({counts[tab]})
          </button>
        ))}
      </div>

      {/* Card list — matches Stitch "Lista de Convites" design */}
      <div className="space-y-4">
        {filteredInvites.length === 0 ? (
          <div className="p-8 text-center text-bone-dim bg-ink-soft border border-gold-soft/20">
            Nenhum convite encontrado.
          </div>
        ) : (
          filteredInvites.map(invite => (
            <div
              key={invite.id}
              className="bg-ink-soft border border-gold-soft/20 p-5 md:p-6 space-y-4 hover:border-gold-soft/40 transition-colors"
            >
              {/* Header row: name + badge */}
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-serif text-bone text-lg md:text-xl truncate">{invite.guest_name}</h3>
                  <p className="font-sans text-bone-dim/60 text-xs uppercase tracking-wider mt-1">
                    Código: <span className="text-bone-dim font-mono">{invite.code}</span>
                  </p>
                </div>
                <span className={`inline-block px-3 py-1 text-[10px] uppercase tracking-[0.15em] border ${statusBadgeClasses(invite.status)} flex-shrink-0`}>
                  {invite.status}
                </span>
              </div>

              {/* Guest count */}
              <div className="flex items-center gap-2 text-bone-dim text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                {invite.max_guests ? `${invite.max_guests} Convidado${invite.max_guests > 1 ? 's' : ''}` : 'Ilimitado'}
              </div>

              {/* Action bar */}
              <div className="flex items-center gap-3 pt-2 border-t border-gold-soft/10">
                <button
                  onClick={() => copyLink(invite.code)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-bone-dim hover:text-gold transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  Copiar Link
                </button>
                <button
                  onClick={() => handleDelete(invite.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-error/70 hover:text-error transition-colors ml-auto"
                >
                  Apagar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
