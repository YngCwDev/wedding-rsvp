'use client'

import { useState } from 'react'
import { updateCouple } from '@/lib/actions/couple'

interface CoupleSettingsProps {
  couple: {
    bride_name: string
    groom_name: string
    story: string | null
    event_date: string
    event_location: string
    event_address: string | null
    message_template: string
  } | null
}

export default function CoupleSettingsForm({ couple }: CoupleSettingsProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setStatus('submitting')
    setError(null)
    const res = await updateCouple(formData)
    
    if (res?.error) {
      setError(res.error)
      setStatus('idle')
    } else {
      setStatus('success')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <form action={handleSubmit} className="bg-ink-soft p-8 border border-gold-soft space-y-8 max-w-3xl">
      <h2 className="font-serif text-2xl text-gold mb-6 border-b border-gold-soft pb-4">Detalhes do Evento</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">Nome da Noiva</label>
          <input type="text" name="bride_name" defaultValue={couple?.bride_name || ''} required className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold" />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">Nome do Noivo</label>
          <input type="text" name="groom_name" defaultValue={couple?.groom_name || ''} required className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-bone-dim uppercase tracking-wider block">Nossa História</label>
        <textarea name="story" rows={4} defaultValue={couple?.story || ''} className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold resize-none" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">Data e Hora (ISO)</label>
          <input type="datetime-local" name="event_date" defaultValue={couple?.event_date ? new Date(couple.event_date).toISOString().slice(0, 16) : ''} required className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold" />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">Nome do Local</label>
          <input type="text" name="event_location" defaultValue={couple?.event_location || ''} required className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-bone-dim uppercase tracking-wider block">Morada do Local (Opcional)</label>
        <input type="text" name="event_address" defaultValue={couple?.event_address || ''} className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold" />
      </div>

      <div className="space-y-2">
        <label className="text-sm text-bone-dim uppercase tracking-wider block">Mensagem Personalizada Template</label>
        <p className="text-xs text-bone-dim/70 mb-2">Variáveis disponíveis: {'{{nome_convidado}}, {{data}}, {{local}}'}</p>
        <textarea name="message_template" rows={3} defaultValue={couple?.message_template || 'Querido(a) {{nome_convidado}}, gostaríamos muito da sua presença em {{local}} no dia {{data}}.'} required className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold resize-none" />
      </div>

      {error && <div className="text-error text-sm">{error}</div>}
      {status === 'success' && <div className="text-gold text-sm">Dados atualizados com sucesso!</div>}

      <div className="pt-4 flex justify-end">
        <button type="submit" disabled={status === 'submitting'} className="px-8 py-3 bg-gold text-ink uppercase text-sm tracking-widest hover:bg-gold-deep transition-colors disabled:opacity-50">
          {status === 'submitting' ? 'A guardar...' : 'Guardar Alterações'}
        </button>
      </div>
    </form>
  )
}
