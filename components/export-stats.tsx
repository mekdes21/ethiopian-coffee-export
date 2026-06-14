'use client'

import { motion, Variants } from 'framer-motion'

const stats = [
  { number: '10,000+', label: 'Tons Exported Annually' },
  { number: '40+', label: 'Countries Served' },
  { number: '500+', label: 'Roasters Partnered' },
  { number: '95%', label: 'Customer Satisfaction' },
]

export function ExportImpactStats() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <section className="py-24 md:py-32 bg-[#F9F8F6] relative overflow-hidden">

      {/* soft background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C9B59C]/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-[#C9B59C] text-xs tracking-[0.35em] uppercase">
            Global Impact
          </p>

          <h2 className="mt-4 font-playfair text-4xl md:text-5xl font-semibold text-[#2D2520]">
            Industry Leading Excellence
          </h2>

          <div className="w-24 h-[2px] bg-[#C9B59C]/60 mx-auto mt-6"></div>
        </motion.div>

        {/* STATS */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={item}
              className="relative group"
            >

              {/* vertical accent line */}
              <div className="absolute left-0 top-0 h-full w-[1px] bg-[#C9B59C]/20 group-hover:bg-[#C9B59C]/50 transition" />

              <div className="pl-6">

                {/* number */}
                <h3 className="font-playfair text-4xl md:text-5xl font-semibold text-[#2D2520] group-hover:text-[#C9B59C] transition">
                  {stat.number}
                </h3>

                {/* label */}
                <p className="mt-3 text-[#6B6560] text-sm tracking-wide leading-relaxed">
                  {stat.label}
                </p>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}