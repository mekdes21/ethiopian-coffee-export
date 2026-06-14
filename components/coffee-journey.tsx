'use client'

import { motion } from 'framer-motion'

export function CoffeeJourneyTimeline() {
  const stages = [
    {
      title: 'Farm & Direct Trade',
      description:
        'Direct partnerships with highland farmers at 1,900–2,200m elevation.',
    },
    {
      title: 'Processing & Washing',
      description: 'Traditional washed and natural processing methods.',
    },
    {
      title: 'Quality Control',
      description: 'Rigorous cupping, grading, and export preparation.',
    },
    {
      title: 'Global Shipping',
      description: 'Direct logistics to specialty roasters worldwide.',
    },
  ]

  return (
    <section className="py-24 md:py-36 bg-[#F9F8F6] relative overflow-hidden">

      {/* soft background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#C9B59C]/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">

        <div className="grid md:grid-cols-12 gap-20">

          {/* LEFT SIDE (EDITORIAL BRAND BLOCK) */}
          <div className="md:col-span-5 relative">

            {/* vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#C9B59C]/30" />

            <div className="pl-8 space-y-8">

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-[#C9B59C] text-xs tracking-[0.35em] uppercase"
              >
                Ethiopian Coffee Export Network
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="font-playfair text-4xl md:text-5xl font-semibold text-[#2D2520] leading-tight"
              >
                From highland farms to global specialty roasters
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-[#6B6560] text-base leading-relaxed max-w-md"
              >
                We connect Ethiopian farmers directly with global roasters,
                ensuring traceability, quality, and fair trade at every step of the journey.
              </motion.p>

              {/* subtle highlight */}
              <div className="pt-6 border-t border-[#C9B59C]/20 space-y-2">
                <p className="text-sm text-[#2D2520] font-medium">
                  Direct Trade Philosophy
                </p>
                <p className="text-xs text-[#6B6560] leading-relaxed">
                  No middlemen. Full transparency. Sustainable sourcing from origin to cup.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE (MINIMAL TIMELINE) */}
          <div className="md:col-span-7 relative">

            {/* vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#C9B59C]/30" />

            <div className="space-y-14 pl-10">

              {stages.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >

                  {/* dot */}
                  <div className="absolute -left-[29px] top-2 w-3 h-3 rounded-full bg-[#C9B59C]" />

                  <h3 className="font-playfair text-2xl font-semibold text-[#2D2520]">
                    {stage.title}
                  </h3>

                  <p className="text-[#6B6560] mt-2 text-sm leading-relaxed max-w-xl">
                    {stage.description}
                  </p>

                </motion.div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}