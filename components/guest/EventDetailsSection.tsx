'use client'

import { motion } from 'framer-motion'
import GoldDivider from './GoldDivider'

interface EventDetailsProps {
  date: string
  location: string
  address: string | null
  mapUrl: string | null
}

export default function EventDetailsSection({ date, location, address, mapUrl }: EventDetailsProps) {
  const dateObj = new Date(date)
  const formattedDate = dateObj.toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
  // Capitalize first letter of month
  const displayDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)

  const formattedTime = dateObj.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full"
    >
      <h2 className="font-serif italic text-gold text-3xl md:text-4xl text-center mb-10">
        Detalhes do Evento
      </h2>

      {/* Event card with ink-soft background */}
      <div className="bg-ink-soft border border-gold-soft/40 p-8 md:p-12 text-center space-y-8">
        {/* QUANDO */}
        <div>
          <p className="font-sans text-bone-dim text-xs uppercase tracking-[0.25em] mb-3">Quando</p>
          <p className="font-serif text-bone text-2xl md:text-3xl mb-1">
            {displayDate}
          </p>
          <p className="font-sans text-bone-dim text-sm">
            Às {formattedTime} hrs
          </p>
        </div>

        {/* ONDE */}
        <div>
          <p className="font-sans text-bone-dim text-xs uppercase tracking-[0.25em] mb-3">Onde</p>
          <p className="font-serif text-bone text-2xl md:text-3xl mb-1">
            {location}
          </p>
          {address && (
            <p className="font-sans text-bone-dim text-sm max-w-xs mx-auto">
              {address}
            </p>
          )}
        </div>

        {/* Map button */}
        {mapUrl && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors duration-300"
            >
              Ver Mapa
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 3v18" />
              </svg>
            </a>
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-12"
      >
        <GoldDivider />
      </motion.div>
    </motion.section>
  )
}
