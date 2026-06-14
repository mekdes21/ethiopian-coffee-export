'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Globe } from 'lucide-react'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section className="min-h-screen bg-[#F9F8F6] overflow-hidden pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
        >
          {/* Left Content */}
          <div className="col-span-1 md:col-span-6 space-y-12">
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.p 
                variants={itemVariants}
                className="text-[#C9B59C] text-sm font-medium tracking-widest uppercase"
              >
                Premium Ethiopian Origin
              </motion.p>
              
              <motion.h1 
                variants={itemVariants}
                className="font-playfair text-5xl md:text-7xl font-bold text-[#2D2520] leading-tight text-balance"
              >
                Premium Ethiopian Coffee Exported Worldwide
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="font-cormorant text-xl text-[#6B6560] leading-relaxed max-w-lg"
              >
                Direct trade partnerships with international specialty roasters. Traceable origins, exceptional quality, and sustainable practices. From highland farms to your roastery.
              </motion.p>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-6 pt-6"
            >
              <button className="bg-[#C9B59C] text-[#FFFFFF] px-8 py-4 font-medium hover:bg-[#B8A084] transition-all duration-300 flex items-center gap-2 group">
                Request Export Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-[#C9B59C]/40 text-[#C9B59C] px-8 py-4 font-medium hover:border-[#C9B59C] hover:bg-[#C9B59C]/5 transition-all duration-300">
                Explore Varieties
              </button>
            </motion.div>
          </div>

          {/* Right Decorative Content */}
          <motion.div 
            variants={itemVariants}
            className="col-span-1 md:col-span-6 relative h-80 md:h-96"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9B59C]/20 via-transparent to-[#2E7D32]/10 rounded-3xl backdrop-blur-md border border-[#C9B59C]/20 flex items-center justify-center">
              <div className="text-center space-y-4">
                <Globe className="w-24 h-24 text-[#C9B59C]/40 mx-auto" />
                <p className="font-playfair text-3xl text-[#C9B59C] font-bold">40+</p>
                <p className="text-[#6B6560] text-sm tracking-wide">Countries Served</p>
              </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 right-10 bg-[#EFE9E3] border border-[#C9B59C]/30 rounded-lg px-6 py-3 backdrop-blur-sm"
            >
              <p className="text-[#C9B59C] font-medium text-sm">Direct Trade Origin Tracking</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
