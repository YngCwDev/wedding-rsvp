'use client'

import { motion } from 'framer-motion'
import { MapPin, CalendarClock } from 'lucide-react'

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
      className="w-full bg-ink-soft p-8 md:p-12 text-center"
    >
      <div className="flex items-center justify-center gap-4 mb-10">
        <div className="h-px bg-gold-soft flex-1 max-w-[40px]" />
        <h2 className="text-3xl md:text-4xl font-serif text-gold">A Celebração</h2>
        <div className="h-px bg-gold-soft flex-1 max-w-[40px]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col items-center">
          <CalendarClock className="w-8 h-8 text-gold mb-4" strokeWidth={1} />
          <h3 className="font-serif text-2xl text-bone mb-2">Quando</h3>
          <p className="text-bone-dim">{formattedDate}</p>
          <p className="text-bone-dim">às {formattedTime}h</p>
        </div>

        <div className="flex flex-col items-center">
          <MapPin className="w-8 h-8 text-gold mb-4" strokeWidth={1} />
          <h3 className="font-serif text-2xl text-bone mb-2">Onde</h3>
          <p className="text-bone-dim mb-1">{location}</p>
          {address && <p className="text-bone-dim text-sm max-w-xs">{address}</p>}
          
          {mapUrl && (
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-sm uppercase tracking-widest text-gold hover:text-gold-deep border-b border-gold pb-1 transition-colors"
            >
              Ver no Mapa
            </a>
          )}
        </div>
      </div>
    </motion.section>
  )
}
