'use client'

import { motion } from 'framer-motion'
import GoldDivider from './GoldDivider'

export default function GallerySection({ photos }: { photos: string[] }) {
  return (
    <section className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center mb-6"
      >
        <h2 className="font-serif text-bone text-3xl md:text-4xl mb-4">Nossa História em Imagens</h2>
        <GoldDivider />
      </motion.div>

      <div className="mt-12 space-y-4">
        {/* First photo — hero, full-width, taller */}
        {photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-full aspect-[3/4] overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photos[0]}
              alt="Galeria 1"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1.5s] ease-out"
            />
          </motion.div>
        )}

        {/* Middle photos — 2-column grid */}
        {photos.length > 1 && (
          <div className="grid grid-cols-2 gap-4">
            {photos.slice(1, 3).map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, delay: (i + 1) * 0.1, ease: 'easeOut' }}
                className="aspect-square overflow-hidden border border-gold-soft/30"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt={`Galeria ${i + 2}`}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1.5s] ease-out"
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Remaining photos — full-width or 2-col alternating */}
        {photos.slice(3).map((photo, i) => (
          <motion.div
            key={i + 3}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: (i + 3) * 0.1, ease: 'easeOut' }}
            className={`overflow-hidden ${i % 2 === 0 ? 'aspect-video' : 'aspect-[4/3]'}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt={`Galeria ${i + 4}`}
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1.5s] ease-out"
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
