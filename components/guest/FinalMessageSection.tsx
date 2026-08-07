'use client'

import { motion } from 'framer-motion'
import { interpolateTemplate } from '@/lib/utils/template'

interface FinalMessageProps {
  template: string
  guestName: string
  date: string
  location: string
}

export default function FinalMessageSection({ template, guestName, date, location }: FinalMessageProps) {
  const dateObj = new Date(date)
  const formattedDate = dateObj.toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })

  const message = interpolateTemplate(template, {
    nome_convidado: guestName,
    data: formattedDate,
    local: location
  })

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full text-center px-4"
    >
      <div className="text-gold mb-6 text-4xl">❖</div>
      <p className="font-serif text-2xl md:text-3xl text-bone italic leading-relaxed">
        {message}
      </p>
    </motion.section>
  )
}
