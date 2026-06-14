'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Globe } from 'lucide-react'
import { Variants } from 'framer-motion'

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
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
    <section className="relative min-h-screen flex items-center bg-[#F9F8F6] overflow-hidden pt-32 pb-20">

      {/* Soft background atmosphere */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#C9B59C]/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#2E7D32]/10 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
        >

          {/* LEFT */}
          <div className="md:col-span-6 space-y-8">

            <motion.div variants={itemVariants} className="space-y-5">

              <div className="flex items-center gap-3">
                <span className="w-10 h-[1px] bg-[#C9B59C]" />
                <p className="text-[#C9B59C] text-xs tracking-[0.3em] uppercase">
                  Ethiopian Specialty Coffee
                </p>
              </div>

              <h1 className="font-playfair text-5xl md:text-6xl font-semibold text-[#2D2520] leading-[1.1]">
                Exporting Ethiopia’s finest coffee to the world
              </h1>

              <p className="text-[#6B6560] text-lg leading-relaxed max-w-xl">
                Direct trade relationships with global roasters. Fully traceable,
                ethically sourced, and grown in Ethiopia’s high-altitude regions.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">

              <button className="bg-[#C9B59C] text-white px-7 py-3.5 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition">
                Request Export Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <button className="border border-[#C9B59C] text-[#2D2520] px-7 py-3.5 rounded-full font-medium hover:bg-[#C9B59C]/10 transition">
                Explore Varieties
              </button>

            </motion.div>

            {/* small stats */}
            <motion.div variants={itemVariants} className="flex gap-10 pt-6">
              <div>
                <p className="text-2xl font-semibold text-[#2D2520]">40+</p>
                <p className="text-xs text-[#6B6560] tracking-wide">Countries</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#2D2520]">100%</p>
                <p className="text-xs text-[#6B6560] tracking-wide">Traceable</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#2D2520]">Direct</p>
                <p className="text-xs text-[#6B6560] tracking-wide">Trade Model</p>
              </div>
            </motion.div>

          </div>

          {/* RIGHT */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-6 relative h-[420px]"
          >

            {/* Main card */}
            <div className="absolute inset-0 rounded-3xl bg-white shadow-xl border border-[#C9B59C]/20 overflow-hidden">

              {/* top visual */}
              <div className="h-2/3 bg-gradient-to-br from-[#C9B59C]/20 to-[#2E7D32]/10 flex items-center justify-center">
                      <img
        src="/heroimage.png"
        alt="Ethiopian Coffee"
        className="w-full h-full object-cover"
      />
              </div>

              {/* bottom content */}
              <div className="p-6">
                <p className="text-[#C9B59C] text-xs tracking-widest uppercase">
                  Global Reach
                </p>
                <p className="text-[#2D2520] font-semibold text-lg mt-1">
                  Ethiopian Coffee Network
                </p>
                <p className="text-[#6B6560] text-sm mt-2">
                  Connecting farmers directly with specialty roasters worldwide.
                </p>
              </div>

            </div>

            {/* floating card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 right-6 bg-white border border-[#C9B59C]/30 shadow-md rounded-2xl px-4 py-3"
            >
              <p className="text-xs text-[#C9B59C] tracking-wide">
                Specialty Grade A
              </p>
            </motion.div>

          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}