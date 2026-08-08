'use client'

import { motion } from 'framer-motion'
import { interpolateTemplate } from '@/lib/utils/template'
import GoldDivider from './GoldDivider'

interface FinalMessageProps {
  template: string
  guestName: string
  date: string
  location: string
  brideName: string
  groomName: string
}

export default function FinalMessageSection({ template, guestName, date, location, brideName, groomName }: FinalMessageProps) {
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

  const brideInitial = brideName?.charAt(0) || ''
  const groomInitial = groomName?.charAt(0) || ''

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full text-center px-2"
    >
      {/* Vertical gold line */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-px h-16 bg-gold-soft mx-auto mb-8 origin-top"
      />

      {/* Greeting */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-serif italic text-gold text-2xl md:text-3xl mb-6"
      >
        Aos nossos queridos convidados,
      </motion.h3>

      {/* Message body */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-bone-dim leading-relaxed font-light text-base max-w-md mx-auto mb-10"
      >
        {message}
      </motion.p>

      {/* Monogram signature */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mb-4"
      >
        <GoldDivider ornament="monogram" monogramText={`${brideInitial} & ${groomInitial}`} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="font-sans text-bone-dim text-[10px] uppercase tracking-[0.3em] mt-4"
      >
        Com amor
      </motion.p>
    </motion.section>
  )
}
