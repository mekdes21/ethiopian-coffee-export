'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { submitInquiry } from '@/app/actions/inquiries'
import { SuccessModal } from './success-modal'

interface SampleLotModalProps {
  isOpen: boolean
  onClose: () => void
  productName: string
  productRegion: string
}

export function SampleLotModal({
  isOpen,
  onClose,
  productName,
  productRegion,
}: SampleLotModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: '',
    phone: '',
    requestedVolume: '100-500kg',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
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
        destinationCountries: [formData.country],
        requestedVolume: formData.requestedVolume,
        preferredVarieties: [productName],
        message: `Sample lot request for ${productName} from ${productRegion}`,
      })

      if (result.success) {
        setShowSuccess(true)
        setFormData({
          name: '',
          email: '',
          company: '',
          country: '',
          phone: '',
          requestedVolume: '100-500kg',
        })
        setTimeout(() => {
          onClose()
          setShowSuccess(false)
        }, 2000)
      } else {
        setError(result.error || 'Failed to submit request')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="bg-[#EFE9E3] border border-[#C9B59C]/30 rounded-lg p-6 md:p-8 shadow-2xl">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 hover:bg-[#F9F8F6] rounded-full transition-colors duration-200"
                >
                  <X className="w-5 h-5 text-[#6B6560]" />
                </button>

                {/* Header */}
                <div className="mb-6">
                  <p className="text-[#C9B59C] text-xs font-medium tracking-widest uppercase mb-2">
                    Sample Request
                  </p>
                  <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#2D2520]">
                    Request {productName}
                  </h2>
                  <p className="text-[#6B6560] text-sm mt-2">{productRegion}</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[#2D2520] text-xs font-medium mb-2">
                      Full Name <span className="text-[#C9B59C]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 py-2 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm rounded"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[#2D2520] text-xs font-medium mb-2">
                      Email <span className="text-[#C9B59C]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 py-2 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm rounded"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-[#2D2520] text-xs font-medium mb-2">
                      Company <span className="text-[#C9B59C]">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 py-2 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm rounded"
                      placeholder="Your company"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-[#2D2520] text-xs font-medium mb-2">
                      Country <span className="text-[#C9B59C]">*</span>
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 py-2 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm rounded"
                      placeholder="Your country"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[#2D2520] text-xs font-medium mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 py-2 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 placeholder-[#6B6560] text-sm rounded"
                      placeholder="+1-555-000-0000"
                    />
                  </div>

                  {/* Volume */}
                  <div>
                    <label className="block text-[#2D2520] text-xs font-medium mb-2">
                      Requested Volume
                    </label>
                    <select
                      name="requestedVolume"
                      value={formData.requestedVolume}
                      onChange={handleChange}
                      className="w-full bg-[#F9F8F6] border border-[#C9B59C]/20 text-[#2D2520] px-3 py-2 focus:outline-none focus:border-[#C9B59C] transition-colors duration-300 text-sm rounded"
                    >
                      <option value="100-500kg">100-500 kg</option>
                      <option value="500kg-1ton">500 kg - 1 ton</option>
                      <option value="1-5tons">1-5 tons</option>
                      <option value="5-10tons">5-10 tons</option>
                      <option value="10tons+">10+ tons</option>
                    </select>
                  </div>

                  {/* Error */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-red-900/20 border border-red-600/40 text-red-300 px-3 py-2 rounded text-xs"
                    >
                      {error}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#C9B59C] text-[#F9F8F6] px-6 py-2 font-medium hover:bg-[#d9a955] transition-all duration-300 flex items-center justify-center gap-2 group rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    {loading ? 'Submitting...' : 'Request Sample'}
                    {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Sample Requested!"
        message={`Your sample lot request for ${productName} has been received.`}
        subMessage="We will contact you within 24 hours with details and pricing."
      />
    </>
  )
}
