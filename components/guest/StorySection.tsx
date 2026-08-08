'use client'

import { motion } from 'framer-motion'
import GoldDivider from './GoldDivider'

interface StorySectionProps {
  story: string
  coverPhotoUrl?: string | null
}

export default function StorySection({ story, coverPhotoUrl }: StorySectionProps) {
  // Split story into paragraphs
  const paragraphs = story.split('\n').filter(p => p.trim())

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full text-center"
    >
      <h2 className="font-serif italic text-gold text-3xl md:text-4xl mb-6">Nossa História</h2>

      {/* Story photo (if couple has a cover photo, reuse it here) */}
      {coverPhotoUrl && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="w-full aspect-[4/3] overflow-hidden mb-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverPhotoUrl}
            alt="Nossa história"
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}

      <div className="space-y-6 text-left">
        {paragraphs.map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
            className="text-bone-dim leading-relaxed font-light text-base"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-12"
      >
        <GoldDivider />
      </motion.div>
    </motion.section>
  )
}
