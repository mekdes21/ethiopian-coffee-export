'use client'

import { motion } from 'framer-motion'

const logos = [
  { name: 'Organic Certified', color: '#2E7D32' },
  { name: 'Fair Trade', color: '#C9B59C' },
  { name: 'Rainforest Alliance', color: '#2E7D32' },
  { name: 'Direct Trade', color: '#C9B59C' },
  { name: 'Carbon Neutral', color: '#2E7D32' },
  { name: 'Regenerative', color: '#C9B59C' },
]

export function CertificationsMarquee() {
  const marqueeVariants = {
    animate: {
      x: [0, -1200],
      transition: {
        duration: 40,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  }

  return (
    <section className="py-12 md:py-16 bg-[#F9F8F6] border-y border-[#C9B59C]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase">
            Trusted Certifications
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            variants={marqueeVariants}
            animate="animate"
            className="flex gap-4 md:gap-16"
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center h-16 md:h-20 px-4 md:px-8 border border-[#C9B59C]/20 rounded-lg bg-[#EFE9E3]/50 backdrop-blur-sm"
              >
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="w-3 md:w-4 h-3 md:h-4 rounded-full"
                    style={{ backgroundColor: logo.color, opacity: 0.7 }}
                  ></div>
                  <span className="text-[#2D2520] text-xs font-medium tracking-wider whitespace-nowrap">
                    {logo.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-[#F9F8F6] to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-[#F9F8F6] to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  )
}
