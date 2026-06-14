'use client'

import { motion, Variants } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const complianceSteps = [
  {
    title: 'Export License & Permits',
    details: 'Full compliance with Ethiopian Coffee and Tea Authority (ECTA) export regulations, FCA certifications, and international phytosanitary standards.',
  },
  {
    title: 'Cupping Verification',
    details: 'Independent third-party cupping analysis with detailed flavor profiles, cup scores, and quality certifications delivered with each shipment.',
  },
  {
    title: 'Documentation Package',
    details: 'Complete shipping documentation including Bills of Lading, Commercial Invoices, Certificates of Origin, and Phytosanitary Certificates.',
  },
  {
    title: 'Customs Clearance',
    details: 'Pre-arranged customs clearance with major international ports. Full support through import procedures in destination countries.',
  },
  {
    title: 'Logistics & Tracking',
    details: 'Real-time container tracking, climate-controlled shipping, and insurance coverage for complete supply chain visibility.',
  },
]

export function ServicesAndCompliance() {
  const [expandedIndex, setExpandedIndex] = useState(0)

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

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section className="py-32 bg-[#F9F8F6] border-y border-[#C9B59C]/10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-3">
            Export Excellence
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#2D2520] mb-4">
            Services & Compliance
          </h2>
          <div className="w-12 md:w-24 h-1 bg-gradient-to-r from-[#C9B59C] to-transparent mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-16">
          {/* Service Cards */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="col-span-1"
          >
            <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-8 backdrop-blur-sm hover:border-[#C9B59C]/40 transition-all duration-300 h-full">
              <h3 className="font-cormorant text-2xl font-bold text-[#C9B59C] mb-4">
                Green Coffee Export
              </h3>
              <p className="text-[#6B6560] leading-relaxed mb-4">
                Bulk green coffee exports from 5-tonne micro-lots to full container shipments (18-20 tonnes).
              </p>
              <ul className="space-y-2 text-sm text-[#6B6560]">
                <li>✓ Micro-lot customization</li>
                <li>✓ Container availability</li>
                <li>✓ Direct pricing</li>
                <li>✓ Quality guarantees</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-1"
          >
            <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-8 backdrop-blur-sm hover:border-[#C9B59C]/40 transition-all duration-300 h-full">
              <h3 className="font-cormorant text-2xl font-bold text-[#C9B59C] mb-4">
                Private Label Services
              </h3>
              <p className="text-[#6B6560] leading-relaxed mb-4">
                Custom packaging, branding, and white-label options for roasters and distributors.
              </p>
              <ul className="space-y-2 text-sm text-[#6B6560]">
                <li>✓ Custom branding</li>
                <li>✓ Packaging design</li>
                <li>✓ Minimum order flexibility</li>
                <li>✓ Quality consistency</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-1"
          >
            <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-8 backdrop-blur-sm hover:border-[#C9B59C]/40 transition-all duration-300 h-full">
              <h3 className="font-cormorant text-2xl font-bold text-[#C9B59C] mb-4">
                Bulk Logistics
              </h3>
              <p className="text-[#6B6560] leading-relaxed mb-4">
                End-to-end shipping coordination with optimal container consolidation.
              </p>
              <ul className="space-y-2 text-sm text-[#6B6560]">
                <li>✓ Port to port delivery</li>
                <li>✓ Climate control</li>
                <li>✓ Insurance included</li>
                <li>✓ Real-time tracking</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Compliance Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="font-playfair text-2xl font-bold text-[#2D2520] mb-8">
            Documentation & Compliance Process
          </h3>

          {complianceSteps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg overflow-hidden backdrop-blur-sm"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? -1 : index)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-[#C9B59C]/5 transition-colors duration-300 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#C9B59C]/20 flex items-center justify-center text-[#C9B59C] font-bold text-sm">
                    {index + 1}
                  </div>
                  <h4 className="font-cormorant text-lg font-bold text-[#2D2520]">
                    {step.title}
                  </h4>
                </div>
                <motion.div
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-[#C9B59C]" />
                </motion.div>
              </button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: expandedIndex === index ? 'auto' : 0,
                  opacity: expandedIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-[#6B6560] border-t border-[#C9B59C]/10">
                  {step.details}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
