'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { ShoppingCart, Package, Globe, CheckCircle, FileText, Truck, Building2, Award } from 'lucide-react'
import { useState } from 'react'

const services = [
  {
    icon: ShoppingCart,
    title: 'Green Coffee Export',
    description: 'Direct export of premium green beans from our partner cooperatives across all major Ethiopian regions.',
    features: ['Bulk container exports', 'Multiple origin selection', 'Year-round availability', 'Direct trade pricing'],
  },
  {
    icon: Package,
    title: 'Private Label Services',
    description: 'Custom sourcing, roasting partnerships, and private label development for international distributors.',
    features: ['Custom blending', 'Branded packaging', 'Logistics support', 'Quality assurance'],
  },
  {
    icon: Globe,
    title: 'Global Logistics',
    description: 'End-to-end shipping solutions to 40+ countries with full documentation and compliance.',
    features: ['Port-to-port delivery', 'Insurance included', 'Real-time tracking', 'Custom clearance'],
  },
]

const complianceSteps = [
  {
    step: 1,
    title: 'Export License Verification',
    items: [
      'Ethiopian Ministry of Trade approval',
      'Currency authorization certificate',
      'Certificate of origin documentation',
      'Organic certification review',
    ],
  },
  {
    step: 2,
    title: 'Quality Inspection & Sampling',
    items: [
      'Pre-shipment quality assessment',
      'SCA cupping protocols',
      'Moisture content verification',
      'Defect density analysis',
    ],
  },
  {
    step: 3,
    title: 'Documentation & Clearance',
    items: [
      'Phytosanitary certificate issuance',
      'Commercial invoice preparation',
      'Bill of lading processing',
      'Customs clearance coordination',
    ],
  },
  {
    step: 4,
    title: 'Shipping & Transit',
    items: [
      'Port loading supervision',
      'Container sealing & tracking',
      'Insurance policy activation',
      'Real-time shipment updates',
    ],
  },
  {
    step: 5,
    title: 'Delivery & Compliance',
    items: [
      'Port of destination notification',
      'Import customs support',
      'Final quality verification',
      'Certificate of delivery release',
    ],
  },
]

const certifications = [
  { name: 'Organic Certified', icon: Award },
  { name: 'Fair Trade Certified', icon: Building2 },
  { name: 'ISO 9001:2015', icon: CheckCircle },
  { name: 'Rainforest Alliance', icon: Globe },
]

export default function ServicesPage() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null)

  return (
    <main className="bg-[#F9F8F6] min-h-screen">
      <Navigation />

      {/* Page Hero */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12"
          >
            <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-3">
              Our Services
            </p>
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-[#2D2520] mb-4">
              Export Solutions & Compliance
            </h1>
            <p className="text-[#6B6560] text-base md:text-lg max-w-2xl mx-auto">
              Full-service green coffee export with international quality standards and seamless logistics
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-8 hover:border-[#C9B59C]/40 transition-colors duration-300"
                >
                  <IconComponent className="w-12 h-12 text-[#C9B59C] mb-4" />
                  <h3 className="font-cormorant text-2xl font-bold text-[#2D2520] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[#6B6560] text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#6B6560] text-sm">
                        <CheckCircle className="w-4 h-4 text-[#2E7D32] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Export Process */}
      <section className="py-20 md:py-32 bg-[#EFE9E3] border-t border-[#C9B59C]/10 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#2D2520] mb-4">
              Export Compliance Process
            </h2>
            <p className="text-[#6B6560] text-sm md:text-base">
              Five comprehensive stages ensuring regulatory compliance and quality assurance
            </p>
          </motion.div>

          <div className="space-y-2 md:space-y-3">
            {complianceSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <button
                  onClick={() => setExpandedStep(expandedStep === step.step ? null : step.step)}
                  className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded-lg p-4 md:p-6 text-left hover:border-[#C9B59C]/40 transition-colors duration-300 group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 md:gap-4 min-w-0">
                      <div className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-[#C9B59C]/20 border border-[#C9B59C]/40 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#C9B59C] font-bold text-sm md:text-base">{step.step}</span>
                      </div>
                      <h3 className="font-cormorant text-lg md:text-2xl font-bold text-[#2D2520] group-hover:text-[#C9B59C] transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    <FileText className={`w-4 md:w-5 h-4 md:h-5 text-[#C9B59C] transition-transform duration-300 flex-shrink-0 ${expandedStep === step.step ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {expandedStep === step.step && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#0f0a08] border-x border-b border-[#C9B59C]/20 rounded-b-lg p-4 md:p-6 mt-1"
                  >
                    <ul className="space-y-2 md:space-y-3">
                      {step.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 md:gap-3 text-[#6B6560] text-xs md:text-base">
                          <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-[#2E7D32] mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#2D2520] mb-4">
              International Certifications
            </h2>
            <p className="text-[#6B6560] text-sm md:text-base">
              Meeting the highest global standards for quality and sustainability
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-6 md:p-8 text-center hover:border-[#C9B59C]/40 transition-colors duration-300"
                >
                  <IconComponent className="w-10 md:w-12 h-10 md:h-12 text-[#C9B59C] mx-auto mb-4" />
                  <p className="text-[#2D2520] font-medium text-xs md:text-sm">{cert.name}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
