'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { submitRsvp } from '@/lib/actions/rsvp'
import GoldDivider from './GoldDivider'

interface RsvpFormProps {
  invite: {
    id: string
    code: string
    guest_name: string
    status: 'pendente' | 'confirmado' | 'recusado'
    type: 'liberal' | 'fechado'
    max_guests: number | null
  }
}

export default function RsvpForm({ invite }: RsvpFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState<boolean | null>(null)
  const [numGuests, setNumGuests] = useState(invite.type === 'fechado' ? (invite.max_guests || 1) : 0)

  // Already answered
  if (invite.status !== 'pendente' && status !== 'success') {
    return (
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="w-full text-center"
      >
        <p className="font-sans text-gold text-xs uppercase tracking-[0.25em] mb-3">RSVP</p>
        <h2 className="font-serif text-bone text-3xl md:text-4xl mb-4">Resposta Registada</h2>
        <GoldDivider className="mb-8" />
        <div className="bg-ink-soft border border-gold-soft/40 p-8">
          <div className="text-gold text-4xl mb-4">✓</div>
          <p className="text-bone-dim">
            A sua resposta já se encontra registada como:{' '}
            <span className="text-bone font-medium capitalize">{invite.status}</span>.
          </p>
        </div>
      </motion.section>
    )
  }

  // Success state
  if (status === 'success') {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full text-center"
      >
        <p className="font-sans text-gold text-xs uppercase tracking-[0.25em] mb-3">RSVP</p>
        <h2 className="font-serif text-bone text-3xl md:text-4xl mb-4">Obrigado!</h2>
        <GoldDivider className="mb-8" />
        <div className="bg-ink-soft border border-gold-soft/40 p-8">
          <div className="text-gold text-4xl mb-4">✓</div>
          <h3 className="font-serif text-gold text-2xl mb-2">Resposta Registada</h3>
          <p className="text-bone-dim">Agradecemos a sua confirmação.</p>
        </div>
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

  const decrement = () => setNumGuests(Math.max(0, numGuests - 1))
  const increment = () => {
    const max = invite.max_guests || 20
    setNumGuests(Math.min(max, numGuests + 1))
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full"
    >
      {/* Header */}
      <div className="text-center mb-6">
        <p className="font-sans text-gold text-xs uppercase tracking-[0.25em] mb-3">RSVP</p>
        <h2 className="font-serif text-bone text-3xl md:text-4xl mb-4">Aguardamos a sua presença</h2>
        <GoldDivider />
      </div>

      {/* Form card */}
      <form action={formAction} className="bg-ink-soft border border-gold-soft/40 p-6 md:p-8 mt-8 space-y-8">
        <input type="hidden" name="invite_id" value={invite.id} />
        <input type="hidden" name="code" value={invite.code} />

        {/* Guest name display (read-only, from the invite) */}
        <div className="space-y-2">
          <label className="font-sans text-bone-dim text-xs uppercase tracking-[0.2em] block">
            Nome e Sobrenome
          </label>
          <div className="w-full bg-transparent border border-gold-soft/40 py-3 px-4 text-bone text-sm">
            {invite.guest_name}
          </div>
        </div>

        {/* Confirm / Decline */}
        <div className="text-center space-y-4">
          <p className="font-sans text-bone-dim text-xs uppercase tracking-[0.2em]">
            Você poderá comparecer?
          </p>
          <div className="flex gap-4">
            <label className="flex-1 cursor-pointer">
              <input
                type="radio"
                name="confirmed"
                value="true"
                className="peer sr-only"
                required
                onChange={() => setConfirmed(true)}
              />
              <div className="w-full py-3 text-center border border-gold text-bone-dim font-sans text-xs uppercase tracking-[0.15em] peer-checked:bg-gold peer-checked:text-ink transition-colors duration-300">
                Confirmar
              </div>
            </label>
            <label className="flex-1 cursor-pointer">
              <input
                type="radio"
                name="confirmed"
                value="false"
                className="peer sr-only"
                required
                onChange={() => setConfirmed(false)}
              />
              <div className="w-full py-3 text-center border border-bone-dim/50 text-bone-dim font-sans text-xs uppercase tracking-[0.15em] peer-checked:bg-ink peer-checked:text-bone peer-checked:border-bone-dim transition-colors duration-300">
                Recusar
              </div>
            </label>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-gold-soft/20" />

        {/* Number of guests — stepper */}
        {invite.type === 'liberal' ? (
          <div className="text-center space-y-4">
            <label className="font-sans text-bone-dim text-xs uppercase tracking-[0.2em] block">
              Número de Acompanhantes
            </label>
            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={decrement}
                className="w-12 h-12 rounded-full border border-bone-dim/50 text-bone-dim flex items-center justify-center text-xl hover:border-gold hover:text-gold transition-colors"
              >
                −
              </button>
              <span className="font-serif text-bone text-4xl w-12 text-center">{numGuests}</span>
              <button
                type="button"
                onClick={increment}
                className="w-12 h-12 rounded-full border border-bone-dim/50 text-bone-dim flex items-center justify-center text-xl hover:border-gold hover:text-gold transition-colors"
              >
                +
              </button>
            </div>
            <p className="text-gold/60 text-xs italic">
              Crianças também devem ser contabilizadas.
            </p>
            <input type="hidden" name="num_guests" value={numGuests + 1} />
          </div>
        ) : (
          <div className="text-center py-2">
            <p className="font-sans text-bone-dim text-xs uppercase tracking-[0.2em] mb-2">
              Número de Pessoas
            </p>
            <p className="font-serif text-bone text-2xl">{invite.max_guests || 1}</p>
            <input type="hidden" name="num_guests" value={invite.max_guests || 1} />
          </div>
        )}

        {/* Separator */}
        <div className="border-t border-gold-soft/20" />

        {/* Dietary notes */}
        <div className="space-y-2">
          <label className="font-sans text-bone-dim text-xs uppercase tracking-[0.2em] block">
            Restrições Alimentares / Observações
          </label>
          <textarea
            name="dietary_notes"
            rows={3}
            className="w-full bg-transparent border-b border-gold-soft/40 py-3 text-bone text-sm focus:outline-none focus:border-gold transition-colors resize-none placeholder:text-bone-dim/50"
            placeholder="Ex: Alergia a frutos do mar, vegetariano, etc."
          />
        </div>

        {/* Message (hidden in stepper variant — merge into dietary_notes) */}
        <input type="hidden" name="message" value="" />

        {error && (
          <div className="text-error text-sm text-center bg-error/10 p-3 border border-error/20">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full py-4 border border-gold text-gold font-sans text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {status === 'submitting' ? (
            'A enviar...'
          ) : (
            <>
              Enviar Confirmação
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </>
          )}
        </button>
      </form>
    </motion.section>
  )
}
