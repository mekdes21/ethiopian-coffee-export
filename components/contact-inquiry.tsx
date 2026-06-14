'use client'

import { motion, Variants } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useState } from 'react'
import { submitInquiry } from '@/app/actions/inquiries'
import { SuccessModal } from './success-modal'

export function ContactAndInquiry() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: '',
    phone: '',
    destinationCountries: [] as string[],
    requestedVolume: '',
    preferredVarieties: [] as string[],
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await submitInquiry({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        country: formData.country,
        phone: formData.phone,
        destinationCountries: formData.destinationCountries,
        requestedVolume: formData.requestedVolume,
        preferredVarieties: formData.preferredVarieties.length > 0 ? formData.preferredVarieties : ['Any'],
        message: formData.message,
      })

      if (result.success) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          company: '',
          country: '',
          phone: '',
          destinationCountries: [],
          requestedVolume: '',
          preferredVarieties: [],
          message: '',
        })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(result.error || 'Failed to submit inquiry')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const leftVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  }

  const rightVariants: Variants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section className="py-12 md:py-20 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-3">
            Get Connected
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#2D2520] mb-4">
            B2B Inquiry & Contact
          </h2>
          <div className="w-12 md:w-24 h-1 bg-gradient-to-r from-[#C9B59C] to-transparent mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 md:space-y-8 lg:space-y-12"
          >
            <div className="space-y-6 md:space-y-8">
              {/* Headquarters */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-6 md:p-8 backdrop-blur-sm"
              >
                <h3 className="font-cormorant text-lg md:text-xl font-bold text-[#C9B59C] mb-4">
                  Headquarters
                </h3>
                <p className="text-[#2D2520] leading-relaxed mb-2 text-sm md:text-base">
                  Coffee House Building
                </p>
                <p className="text-[#2D2520] leading-relaxed mb-2 text-sm md:text-base">
                  Addis Ababa, Ethiopia
                </p>
                <p className="text-[#6B6560] text-xs md:text-sm">
                  +251-11-123-4567
                </p>
              </motion.div>

              {/* Direct Lines */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-6 md:p-8 backdrop-blur-sm"
              >
                <h3 className="font-cormorant text-lg md:text-xl font-bold text-[#C9B59C] mb-4">
                  Direct Contact
                </h3>
                <div className="space-y-3">
                  <p className="text-[#6B6560] text-xs md:text-sm">
                    <span className="text-[#C9B59C] font-medium">WhatsApp:</span> +251-9-xx-xxx-xxxx
                  </p>
                  <p className="text-[#6B6560] text-xs md:text-sm">
                    <span className="text-[#C9B59C] font-medium">Signal:</span> Available (Encrypted)
                  </p>
                  <p className="text-[#6B6560] text-xs md:text-sm">
                    <span className="text-[#C9B59C] font-medium">Email:</span> export@origin-coffee.eth
                  </p>
                </div>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#EFE9E3]/50 via-[#F9F8F6] to-[#EFE9E3]/50 border border-[#C9B59C]/20 rounded-lg p-6 md:p-8 backdrop-blur-sm h-40 md:h-48 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-3xl md:text-4xl mb-2">📍</div>
                  <p className="text-[#6B6560] text-xs md:text-sm">
                    Interactive map showing our headquarters in Addis Ababa
                  </p>
                </div>
              </motion.div>

              {/* Download CTA */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#C9B59C] text-[#F9F8F6] px-6 md:px-8 py-3 md:py-4 font-medium hover:bg-[#d9a955] transition-all duration-300 flex items-center justify-center gap-2 group rounded-lg text-sm md:text-base"
              >
                <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                Download Global Company Profile (PDF)
              </motion.button>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded-lg p-6 md:p-8 backdrop-blur-sm">
              <h3 className="font-cormorant text-xl md:text-2xl font-bold text-[#2D2520] mb-2">
                B2B Inquiry Form
              </h3>
              <p className="text-[#6B6560] text-xs md:text-sm mb-6 md:mb-8">
                Submit your details and we&apos;ll connect within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                {/* Name */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Full Name <span className="text-[#C9B59C]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm"
                    placeholder="Your name"
                  />
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Email <span className="text-[#C9B59C]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm"
                    placeholder="your@email.com"
                  />
                </motion.div>

                {/* Company */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Company Name <span className="text-[#C9B59C]">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm"
                    placeholder="Your company"
                  />
                </motion.div>

                {/* Country */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Your Country <span className="text-[#C9B59C]">*</span>
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm"
                    placeholder="Your country"
                  />
                </motion.div>

                {/* Phone (Optional) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.20 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm"
                    placeholder="+1-555-000-0000"
                  />
                </motion.div>

                {/* Requested Volume */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Requested Volume
                  </label>
                  <select
                    name="requestedVolume"
                    value={formData.requestedVolume}
                    onChange={handleChange}
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 text-sm"
                  >
                    <option value="">Select volume...</option>
                    <option value="100-500kg">100-500 kg</option>
                    <option value="500kg-1ton">500 kg - 1 ton</option>
                    <option value="1-5tons">1-5 tons</option>
                    <option value="5-10tons">5-10 tons</option>
                    <option value="10tons+">10+ tons</option>
                  </select>
                </motion.div>

                {/* Preferred Varieties */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-3">
                    Preferred Varieties
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                    {['Yirgacheffe', 'Sidamo', 'Guji', 'Limu', 'Harrar'].map((variety) => (
                      <label
                        key={variety}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={formData.preferredVarieties.includes(variety)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData((prev) => ({
                                ...prev,
                                preferredVarieties: [...prev.preferredVarieties, variety],
                              }))
                            } else {
                              setFormData((prev) => ({
                                ...prev,
                                preferredVarieties: prev.preferredVarieties.filter((v) => v !== variety),
                              }))
                            }
                          }}
                          className="w-4 h-4 accent-[#C9B59C] cursor-pointer"
                        />
                        <span className="text-[#2D2520] text-xs md:text-sm group-hover:text-[#C9B59C] transition-colors">
                          {variety}
                        </span>
                      </label>
                    ))}
                  </div>
                </motion.div>

                {/* Message */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.26 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-[#2D2520] text-xs md:text-sm font-medium mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 md:px-4 py-2 md:py-3 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm h-20 md:h-24 resize-none"
                    placeholder="Tell us more about your business..."
                  />
                </motion.div>

                {/* Error message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-red-900/20 border border-red-600/40 text-red-300 px-3 md:px-4 py-2 md:py-3 rounded text-xs md:text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Success message - removed inline, now using modal */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#2E7D32]/20 border border-[#2E7D32]/40 text-[#90EE90] px-3 md:px-4 py-2 md:py-3 rounded text-xs md:text-sm"
                  >
                    Thank you! Your inquiry has been received. We&apos;ll be in touch within 24 hours.
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#C9B59C] text-[#F9F8F6] px-6 md:px-8 py-2 md:py-3 font-medium hover:bg-[#d9a955] transition-all duration-300 flex items-center justify-center gap-2 group rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                >
                  {loading ? 'Submitting...' : 'Submit Inquiry'}
                  {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      <SuccessModal
        isOpen={submitted}
        onClose={() => setSubmitted(false)}
        title="Inquiry Received!"
        message="Thank you for your interest in our premium Ethiopian coffee."
        subMessage="Our team will review your inquiry and contact you within 24 hours with detailed information and pricing."
      />
    </section>
  )
}
