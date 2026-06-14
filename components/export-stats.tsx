'use client'

import { motion } from 'framer-motion'

const stats = [
  { number: '10,000+', label: 'Tons Exported Annually', icon: '📦' },
  { number: '40+', label: 'Countries Served', icon: '🌍' },
  { number: '500+', label: 'Roasters Partnered', icon: '☕' },
  { number: '95%', label: 'Customer Satisfaction', icon: '⭐' },
]

export function ExportImpactStats() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section className="py-32 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-[#C9B59C] text-sm font-medium tracking-widest uppercase mb-3">
            Global Impact
          </p>
          <h2 className="font-playfair text-5xl font-bold text-[#2D2520] mb-4">
            Industry Leading Excellence
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C9B59C] to-transparent mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-gradient-to-br from-[#EFE9E3] to-[#F9F8F6] border border-[#C9B59C]/20 rounded-lg p-8 text-center hover:border-[#C9B59C]/40 transition-all duration-300 backdrop-blur-sm">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="font-playfair text-3xl md:text-4xl font-bold text-[#C9B59C] mb-2"
                >
                  {stat.number}
                </motion.h3>
                <p className="text-[#6B6560] font-cormorant text-lg tracking-wide">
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
