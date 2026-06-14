'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X } from 'lucide-react'

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  message: string
  subMessage?: string
}

export function SuccessModal({
  isOpen,
  onClose,
  title = 'Success!',
  message,
  subMessage,
}: SuccessModalProps) {
  return (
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
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4"
          >
            <div className="bg-[#EFE9E3] border border-[#C9B59C]/30 rounded-lg p-6 md:p-8 shadow-2xl">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-[#F9F8F6] rounded-full transition-colors duration-200"
              >
                <X className="w-5 h-5 text-[#6B6560]" />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
                >
                  <CheckCircle className="w-16 h-16 md:w-20 md:h-20 text-[#2E7D32]" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="text-center space-y-3">
                <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#2D2520]">
                  {title}
                </h2>
                <p className="text-[#2D2520] text-sm md:text-base leading-relaxed">
                  {message}
                </p>
                {subMessage && (
                  <p className="text-[#6B6560] text-xs md:text-sm leading-relaxed pt-2">
                    {subMessage}
                  </p>
                )}
              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full mt-6 px-6 py-3 bg-[#C9B59C] text-[#F9F8F6] font-bold rounded-lg text-sm md:text-base hover:bg-[#d9a955] transition-colors duration-300"
              >
                Got it!
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
