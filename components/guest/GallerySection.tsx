'use client'

import { motion } from 'framer-motion'

export default function GallerySection({ photos }: { photos: string[] }) {
  return (
    <section className="w-full">
      <div className="flex items-center justify-center gap-4 mb-12">
        <div className="h-px bg-gold-soft flex-1 max-w-[40px]" />
        <h2 className="text-3xl md:text-4xl font-serif text-gold">Galeria</h2>
        <div className="h-px bg-gold-soft flex-1 max-w-[40px]" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
            className={`overflow-hidden ${
              i % 3 === 0 ? 'md:col-span-2 aspect-video' : 'aspect-square'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt={`Galeria ${i + 1}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
