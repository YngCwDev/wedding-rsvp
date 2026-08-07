'use client'

import { motion } from 'framer-motion'
import ScrollHint from './ScrollHint'

interface CoverSectionProps {
  bride: string
  groom: string
  date: string
  coverPhotoUrl: string | null
}

export default function CoverSection({ bride, groom, date, coverPhotoUrl }: CoverSectionProps) {
  const formattedDate = new Date(date).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })

  return (
    <section className="relative w-full h-[100vh] flex flex-col items-center justify-center overflow-hidden">
      {coverPhotoUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverPhotoUrl}
            alt="Casal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
        </motion.div>
      )}

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <div className="text-gold text-2xl font-serif italic">
            {bride.charAt(0)} & {groom.charAt(0)}
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl font-serif text-bone italic mb-6 leading-tight"
        >
          {bride} <br />
          <span className="text-3xl md:text-5xl text-gold-soft">&</span> <br />
          {groom}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 border-t border-gold-soft pt-6"
        >
          <p className="font-serif text-xl text-bone-dim tracking-wider uppercase">
            {formattedDate}
          </p>
        </motion.div>
      </div>

      <ScrollHint />
    </section>
  )
}
