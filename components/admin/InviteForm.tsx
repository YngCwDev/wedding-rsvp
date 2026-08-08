'use client'

import { useState } from 'react'
import { createInvite } from '@/lib/actions/invites'
import Link from 'next/link'

export default function InviteForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [createdCode, setCreatedCode] = useState<string | null>(null)
  const [type, setType] = useState<'liberal' | 'fechado'>('fechado')

  async function handleSubmit(formData: FormData) {
    setStatus('submitting')
    setError(null)
    const res = await createInvite(formData)
    
    if (res?.error) {
      setError(res.error)
      setStatus('idle')
    } else if (res?.success && res.code) {
      setStatus('success')
      setCreatedCode(res.code)
    }
  }

  if (status === 'success' && createdCode) {
    const inviteUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/convite/${createdCode}`
    
    return (
      <div className="bg-ink-soft p-8 border border-gold-soft text-center space-y-6">
        <h3 className="font-serif text-2xl text-gold">Convite Criado!</h3>
        <p className="text-bone-dim">O código do convite é: <strong className="text-bone text-xl">{createdCode}</strong></p>
        <div className="p-4 bg-ink flex items-center justify-between border border-gold-soft">
          <code className="text-sm text-bone break-all text-left">{inviteUrl}</code>
          <button
            onClick={() => navigator.clipboard.writeText(inviteUrl)}
            className="ml-4 px-4 py-2 bg-gold text-ink uppercase text-xs tracking-wider"
          >
            Copiar
          </button>
        </div>
        <div className="flex justify-center gap-4 pt-4">
          <button
            onClick={() => { setStatus('idle'); setCreatedCode(null) }}
            className="px-6 py-2 border border-gold text-gold uppercase text-sm tracking-wider hover:bg-gold hover:text-ink"
          >
            Criar Outro
          </button>
          <Link
            href="/admin/convites"
            className="px-6 py-2 border border-bone-dim text-bone-dim uppercase text-sm tracking-wider hover:bg-bone-dim hover:text-ink"
          >
            Ver Convites
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form action={handleSubmit} className="bg-ink-soft p-8 border border-gold-soft space-y-6 max-w-2xl mx-auto">
      <h2 className="font-serif text-2xl text-gold mb-6">Novo Convite</h2>
      
      <div className="space-y-2">
        <label className="text-sm text-bone-dim uppercase tracking-wider block">Nome do Convidado / Família</label>
        <input
          type="text"
          name="guest_name"
          required
          className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold"
          placeholder="Ex: Família Costa"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm text-bone-dim uppercase tracking-wider block">Tipo de Convite</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="type"
              value="fechado"
              checked={type === 'fechado'}
              onChange={() => setType('fechado')}
              className="accent-gold"
            />
            <span className="text-bone-dim">Fechado (Nº exato de pessoas)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="type"
              value="liberal"
              checked={type === 'liberal'}
              onChange={() => setType('liberal')}
              className="accent-gold"
            />
            <span className="text-bone-dim">Liberal (Até X pessoas)</span>
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-bone-dim uppercase tracking-wider block">
          {type === 'fechado' ? 'Número de Pessoas' : 'Limite de Pessoas (Opcional)'}
        </label>
        <input
          type="number"
          name="max_guests"
          min="1"
          required={type === 'fechado'}
          defaultValue={1}
          className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold"
        />
      </div>

      {error && <div className="text-error text-sm">{error}</div>}

      <div className="pt-4 flex justify-end gap-4">
        <Link
          href="/admin/convites"
          className="px-6 py-3 border border-bone-dim text-bone-dim uppercase text-sm tracking-widest hover:bg-bone-dim hover:text-ink transition-colors"
        >
          Cancelar
        </Link>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="px-6 py-3 bg-gold text-ink uppercase text-sm tracking-widest hover:bg-gold-deep transition-colors disabled:opacity-50"
        >
          {status === 'submitting' ? 'A criar...' : 'Criar Convite'}
        </button>
      </div>
    </form>
  )
}
