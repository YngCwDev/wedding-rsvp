'use client'

import { motion } from 'framer-motion'
import GoldDivider from './GoldDivider'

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
  }).toUpperCase()

  const brideInitial = bride.charAt(0)
  const groomInitial = groom.charAt(0)

  return (
    <section className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background: subtle particle/starfield effect via gradient overlay */}
      {coverPhotoUrl ? (
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.25, scale: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverPhotoUrl}
            alt="Foto do casal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        </motion.div>
      ) : (
        <div className="absolute inset-0 z-0 bg-ink">
          {/* Subtle gradient shimmer for empty state */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,162,39,0.04)_0%,_transparent_70%)]" />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          className="mb-10"
        >
          <span className="font-serif italic text-gold text-5xl md:text-6xl tracking-wider">
            {brideInitial} <span className="text-gold/70">&amp;</span> {groomInitial}
          </span>
        </motion.div>

        {/* Gold divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mb-10"
        >
          <GoldDivider />
        </motion.div>

        {/* Names */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
          className="font-serif italic text-bone text-3xl md:text-5xl tracking-wide mb-4"
        >
          {bride} &amp; {groom}
        </motion.h1>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: 'easeOut' }}
          className="font-sans text-bone-dim text-xs tracking-[0.25em] uppercase"
        >
          {formattedDate}
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-sans">Descubra</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="text-gold">
            <path d="M1 1L8 8L15 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
