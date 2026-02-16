'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function PartnersSection({ partners }) {
  if (!partners || partners.length === 0) return null

  return (
    <section className="py-16 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <h2 className="text-3xl font-bold text-center mb-2">شركاء النجاح</h2>
        <p className="text-center text-muted-foreground">نفخر بثقة عملائنا في مختلف القطاعات</p>
      </div>
      
      <div className="relative w-full flex overflow-hidden">
        <motion.div
          className="flex gap-16 items-center px-16 min-w-full"
          animate={{
            x: [0, -1035], // Adjust based on content width, or use percentage if possible but seamless loop is tricky with percentage
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {/* Double the list for seamless loop */}
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div key={`${partner.id}-${index}`} className="relative w-32 h-32 flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
