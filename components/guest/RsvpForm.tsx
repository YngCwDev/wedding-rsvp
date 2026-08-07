'use client'

import { useState } from 'submitRsvp'
import { motion } from 'framer-motion'
import { submitRsvp } from '@/lib/actions/rsvp'

interface RsvpFormProps {
  invite: {
    id: string
    code: string
    status: 'pendente' | 'confirmado' | 'recusado'
    type: 'liberal' | 'fechado'
    max_guests: number | null
  }
}

export default function RsvpForm({ invite }: RsvpFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)
  
  if (invite.status !== 'pendente' && status !== 'success') {
    return (
      <section className="w-full text-center border-t border-gold-soft pt-12">
        <h3 className="font-serif text-2xl text-gold mb-4">RSVP</h3>
        <p className="text-bone-dim mb-6">
          A sua resposta já se encontra registada como:{' '}
          <span className="text-bone capitalize">{invite.status}</span>.
        </p>
      </section>
    )
  }

  if (status === 'success') {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full text-center border border-gold-soft p-8 bg-ink-soft"
      >
        <div className="text-gold text-4xl mb-4">✓</div>
        <h3 className="font-serif text-2xl text-gold mb-2">Resposta Registada</h3>
        <p className="text-bone-dim">Obrigado por responder.</p>
      </motion.section>
    )
  }

  async function formAction(formData: FormData) {
    setStatus('submitting')
    setError(null)
    const res = await submitRsvp(formData)
    
    if (res?.error) {
      setError(res.error)
      setStatus('idle')
    } else {
      setStatus('success')
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif text-gold mb-2">RSVP</h2>
        <p className="text-bone-dim text-sm uppercase tracking-widest">Confirme a sua presença</p>
      </div>

      <form action={formAction} className="space-y-6">
        <input type="hidden" name="invite_id" value={invite.id} />
        <input type="hidden" name="code" value={invite.code} />

        <div className="flex gap-4">
          <label className="flex-1 cursor-pointer">
            <input type="radio" name="confirmed" value="true" className="peer sr-only" required />
            <div className="w-full py-3 text-center border border-gold-soft text-bone-dim peer-checked:bg-gold peer-checked:text-ink peer-checked:border-gold transition-colors">
              Confirmar
            </div>
          </label>
          <label className="flex-1 cursor-pointer">
            <input type="radio" name="confirmed" value="false" className="peer sr-only" required />
            <div className="w-full py-3 text-center border border-gold-soft text-bone-dim peer-checked:bg-ink-soft peer-checked:text-bone peer-checked:border-bone-dim transition-colors">
              Recusar
            </div>
          </label>
        </div>

        {invite.type === 'liberal' ? (
          <div className="space-y-2">
            <label className="text-sm text-bone-dim uppercase tracking-wider block">
              Nº de Pessoas (incluindo você)
            </label>
            <input
              type="number"
              name="num_guests"
              min="1"
              max={invite.max_guests || undefined}
              defaultValue="1"
              className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold transition-colors"
            />
          </div>
        ) : (
          <div className="text-center p-4 bg-ink-soft text-bone-dim text-sm">
            Este convite é válido para {invite.max_guests} pessoa(s).
            <input type="hidden" name="num_guests" value={invite.max_guests || 1} />
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">
            Restrições Alimentares (Opcional)
          </label>
          <input
            type="text"
            name="dietary_notes"
            className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold transition-colors"
            placeholder="Ex: Vegetariano, sem glúten..."
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-bone-dim uppercase tracking-wider block">
            Mensagem aos Noivos (Opcional)
          </label>
          <textarea
            name="message"
            rows={3}
            className="w-full bg-transparent border-b border-gold-soft py-2 text-bone focus:outline-none focus:border-gold transition-colors resize-none"
            placeholder="Deixe uma mensagem especial..."
          />
        </div>

        {error && (
          <div className="text-error text-sm text-center bg-error/10 p-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full py-4 bg-transparent border border-gold text-gold uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
        >
          {status === 'submitting' ? 'A submeter...' : 'Submeter Resposta'}
        </button>
      </form>
    </motion.section>
  )
}
