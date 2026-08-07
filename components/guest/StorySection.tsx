'use client'

import { motion } from 'framer-motion'

export default function StorySection({ story }: { story: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="w-full text-center"
    >
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="h-px bg-gold-soft flex-1 max-w-[40px]" />
        <h2 className="text-3xl md:text-4xl font-serif text-gold">Nossa História</h2>
        <div className="h-px bg-gold-soft flex-1 max-w-[40px]" />
      </div>
      <p className="text-bone-dim leading-relaxed whitespace-pre-wrap px-4">
        {story}
      </p>
    </motion.section>
  )
}
