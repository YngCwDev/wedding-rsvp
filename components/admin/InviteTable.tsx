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

export default function InviteTable({ invites }: { invites: Invite[] }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'todos' | 'pendente' | 'confirmado' | 'recusado'>('todos')
  
  const filteredInvites = invites.filter(i => {
    const matchSearch = i.guest_name.toLowerCase().includes(search.toLowerCase()) || i.code.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'todos' || i.status === filter
    return matchSearch && matchFilter
  })

  async function handleDelete(id: string) {
    if (confirm('Tem a certeza que deseja apagar este convite?')) {
      await deleteInvite(id)
    }
  }

  const copyLink = (code: string) => {
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/convite/${code}`
    navigator.clipboard.writeText(url)
    alert('Link copiado!')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <input
          type="text"
          placeholder="Pesquisar por nome ou código..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-ink-soft border border-gold-soft py-2 px-4 text-bone focus:outline-none focus:border-gold md:w-1/3"
        />
        <select
          value={filter}
          onChange={e => setFilter(e.target.value as any)}
          className="bg-ink-soft border border-gold-soft py-2 px-4 text-bone focus:outline-none focus:border-gold"
        >
          <option value="todos">Todos os Estados</option>
          <option value="pendente">Pendente</option>
          <option value="confirmado">Confirmado</option>
          <option value="recusado">Recusado</option>
        </select>
      </div>

      <div className="overflow-x-auto border border-gold-soft">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-ink-soft border-b border-gold-soft text-bone-dim text-sm uppercase tracking-wider">
              <th className="p-4 font-normal">Nome</th>
              <th className="p-4 font-normal">Código</th>
              <th className="p-4 font-normal">Estado</th>
              <th className="p-4 font-normal">Nº Pessoas</th>
              <th className="p-4 font-normal text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvites.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-bone-dim">Nenhum convite encontrado.</td>
              </tr>
            ) : (
              filteredInvites.map(invite => (
                <tr key={invite.id} className="border-b border-gold-soft/30 hover:bg-ink-soft/50 transition-colors">
                  <td className="p-4 text-bone">{invite.guest_name}</td>
                  <td className="p-4 font-mono text-gold-soft">{invite.code}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs uppercase tracking-wider rounded-sm ${
                      invite.status === 'confirmado' ? 'bg-gold/20 text-gold' :
                      invite.status === 'recusado' ? 'bg-error/20 text-error' :
                      'bg-bone-dim/20 text-bone-dim'
                    }`}>
                      {invite.status}
                    </span>
                  </td>
                  <td className="p-4 text-bone-dim">{invite.max_guests || 'Ilimitado'}</td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => copyLink(invite.code)}
                      className="text-xs uppercase tracking-wider text-gold hover:text-gold-deep transition-colors"
                    >
                      Copiar Link
                    </button>
                    <button
                      onClick={() => handleDelete(invite.id)}
                      className="text-xs uppercase tracking-wider text-error hover:opacity-80 transition-opacity ml-4"
                    >
                      Apagar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
