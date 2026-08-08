'use client'

import { motion } from 'framer-motion'

interface GoldDividerProps {
  className?: string
  ornament?: 'diamond' | 'monogram'
  monogramText?: string
}

export default function GoldDivider({ className = '', ornament = 'diamond', monogramText }: GoldDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`flex items-center justify-center gap-3 w-full max-w-[280px] mx-auto ${className}`}
    >
      <div className="h-px bg-gold-soft flex-1" />
      {ornament === 'diamond' ? (
        <span className="text-gold text-[10px]">◆</span>
      ) : (
        <span className="text-gold font-serif italic text-sm tracking-wider">{monogramText}</span>
      )}
      <div className="h-px bg-gold-soft flex-1" />
    </motion.div>
  )
}
