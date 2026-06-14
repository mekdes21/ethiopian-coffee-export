'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export function CoffeeJourneyTimeline() {
  const stages = [
    {
      icon: '🌱',
      title: 'Farm & Direct Trade',
      description: 'Direct partnerships with highland farmers at 1,900-2,200m elevation',
      details: ['Micro-lot selection', 'Sustainable farming', 'Fair compensation'],
    },
    {
      icon: '⚙️',
      title: 'Processing & Washing',
      description: 'Traditional washed and natural processing methods',
      details: ['Water quality control', 'Fermentation monitoring', 'Drying protocols'],
    },
    {
      icon: '✓',
      title: 'Quality Control',
      description: 'Rigorous cupping and analysis before export',
      details: ['Cupping standards', 'Traceability checks', 'Certification verification'],
    },
    {
      icon: '🌍',
      title: 'Global Shipping',
      description: 'Direct shipping to international roasters and distributors',
      details: ['Climate control', 'Container tracking', 'Customs documentation'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section id="journey" className="py-16 md:py-32 bg-[#F9F8F6] border-y border-[#C9B59C]/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-3">
            The Coffee Journey
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#2D2520] mb-4">
            From Highland Farms to Your Roastery
          </h2>
          <div className="w-12 md:w-24 h-1 bg-gradient-to-r from-[#C9B59C] to-transparent mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {stages.map((stage, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative"
            >
              {/* Connector Line */}
              {index < stages.length - 1 && (
                <div className="absolute -right-3 top-24 w-6 h-0.5 bg-gradient-to-r from-[#C9B59C] to-transparent"></div>
              )}

              {/* Card */}
              <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-4 md:p-8 backdrop-blur-sm hover:border-[#C9B59C]/40 transition-all duration-300 group cursor-pointer h-full">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <span className="text-3xl md:text-4xl">{stage.icon}</span>
                  <div className="w-6 md:w-8 h-6 md:h-8 rounded-full bg-[#C9B59C]/20 flex items-center justify-center text-[#C9B59C] font-bold text-xs md:text-sm">
                    {index + 1}
                  </div>
                </div>

                <h3 className="font-cormorant text-lg md:text-xl font-bold text-[#2D2520] mb-2">
                  {stage.title}
                </h3>
                <p className="text-[#6B6560] text-xs md:text-sm mb-4 md:mb-6 leading-relaxed">
                  {stage.description}
                </p>

                <div className="space-y-2 pt-3 md:pt-4 border-t border-[#C9B59C]/10">
                  {stage.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[#6B6560] text-xs md:text-sm">
                      <CheckCircle2 className="w-3 h-3 text-[#2E7D32] flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
