'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Download, Send } from 'lucide-react'
import { useState } from 'react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Headquarters',
    value: 'Addis Ababa, Ethiopia',
    detail: 'Premium Coffee Complex, East Industrial Zone',
  },
  {
    icon: Phone,
    label: 'Direct Line',
    value: '+251-116-255-000',
    detail: 'Available Mon-Fri, 08:00-17:00 EAT',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'export@premiumethiopia.coffee',
    detail: 'Response within 2 business hours',
  },
]

export default function ContactPage() {
  const [formStep, setFormStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    destination: '',
    volume: '',
    variety: '',
    message: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleNextStep = () => {
    if (formStep < 3) setFormStep(formStep + 1)
  }

  const handlePrevStep = () => {
    if (formStep > 1) setFormStep(formStep - 1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      destination: '',
      volume: '',
      variety: '',
      message: '',
    })
    setFormStep(1)
    alert('Thank you! Your inquiry has been submitted. We will contact you within 24 hours.')
  }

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
            className="text-center mb-12"
          >
            <p className="text-[#C9B59C] text-sm font-medium tracking-widest uppercase mb-3">
              Get in Touch
            </p>
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-[#2D2520] mb-4">
              B2B Inquiry & Contact
            </h1>
            <p className="text-[#6B6560] text-base md:text-lg max-w-2xl mx-auto">
              Connect with our export team to discuss your coffee sourcing needs and receive personalized quotes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            {/* Left: Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-6 hover:border-[#C9B59C]/40 transition-colors duration-300"
                    >
                      <div className="flex gap-4">
                        <IconComponent className="w-6 h-6 text-[#C9B59C] flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-1">
                            {info.label}
                          </p>
                          <p className="text-[#2D2520] font-cormorant text-lg mb-1">{info.value}</p>
                          <p className="text-[#6B6560] text-sm">{info.detail}</p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg h-64 flex items-center justify-center"
              >
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#C9B59C]/40 mx-auto mb-3" />
                  <p className="text-[#6B6560] text-sm">Location Map</p>
                  <p className="text-[#666] text-xs mt-1">Addis Ababa, Ethiopia</p>
                </div>
              </motion.div>

              {/* Download CTA */}
              <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[#EFE9E3] border border-[#C9B59C]/40 text-[#C9B59C] rounded-lg font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#C9B59C]/10 transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                Download Company Profile (PDF)
              </motion.button>
            </motion.div>

            {/* Right: Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-8"
            >
              <div className="mb-8">
                <p className="text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                  Step {formStep} of 3
                </p>
                <div className="flex gap-2">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        step <= formStep ? 'bg-[#C9B59C]' : 'bg-[#C9B59C]/20'
                      }`}
                    ></div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Company Info */}
                {formStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] placeholder-[#666] focus:border-[#C9B59C] outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] placeholder-[#666] focus:border-[#C9B59C] outline-none transition-colors"
                        placeholder="Your Company"
                      />
                    </div>
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] placeholder-[#666] focus:border-[#C9B59C] outline-none transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] placeholder-[#666] focus:border-[#C9B59C] outline-none transition-colors"
                        placeholder="+1-555-0000"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Order Details */}
                {formStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Destination Country *
                      </label>
                      <input
                        type="text"
                        name="destination"
                        value={formData.destination}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] placeholder-[#666] focus:border-[#C9B59C] outline-none transition-colors"
                        placeholder="United States"
                      />
                    </div>
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Container Volume (bags) *
                      </label>
                      <select
                        name="volume"
                        value={formData.volume}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] focus:border-[#C9B59C] outline-none transition-colors"
                      >
                        <option value="">Select volume</option>
                        <option value="50-100">50-100 bags</option>
                        <option value="100-250">100-250 bags</option>
                        <option value="250-500">250-500 bags</option>
                        <option value="500+">500+ bags</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Coffee Variety Interest *
                      </label>
                      <select
                        name="variety"
                        value={formData.variety}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] focus:border-[#C9B59C] outline-none transition-colors"
                      >
                        <option value="">Select variety</option>
                        <option value="yirgacheffe">Yirgacheffe</option>
                        <option value="sidamo">Sidamo</option>
                        <option value="guji">Guji</option>
                        <option value="limu">Limu</option>
                        <option value="harrar">Harrar</option>
                        <option value="mixed">Mixed Lot</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Additional Info */}
                {formStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[#C9B59C] text-xs uppercase tracking-widest font-medium mb-2">
                        Additional Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 rounded px-4 py-3 text-[#2D2520] placeholder-[#666] focus:border-[#C9B59C] outline-none transition-colors resize-none h-32"
                        placeholder="Tell us about your sourcing requirements..."
                      />
                    </div>
                    <div className="bg-[#F9F8F6] border border-[#C9B59C]/20 rounded p-4">
                      <p className="text-[#6B6560] text-xs">
                        ✓ Our team will review your inquiry and contact you within 24 hours with personalized pricing and availability information.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-3 pt-4">
                  {formStep > 1 && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={handlePrevStep}
                      className="flex-1 py-3 border border-[#C9B59C]/40 text-[#C9B59C] rounded font-medium text-sm hover:bg-[#C9B59C]/10 transition-colors duration-300"
                    >
                      Back
                    </motion.button>
                  )}
                  {formStep < 3 ? (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={handleNextStep}
                      className="flex-1 py-3 bg-[#C9B59C] text-[#F9F8F6] rounded font-bold text-sm hover:bg-[#E8B857] transition-colors duration-300"
                    >
                      Continue
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="flex-1 py-3 bg-[#C9B59C] text-[#F9F8F6] rounded font-bold text-sm hover:bg-[#E8B857] transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Send Inquiry
                    </motion.button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
