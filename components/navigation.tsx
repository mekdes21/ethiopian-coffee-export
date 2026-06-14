'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 bg-[#F9F8F6]/80 backdrop-blur-md border-b border-[#C9B59C]/10 py-4 md:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="font-playfair text-xl md:text-2xl font-bold text-[#C9B59C] tracking-wide">
          ORIGIN
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 md:gap-12 text-sm">
          <Link href="#journey" className="text-[#2D2520] hover:text-[#C9B59C] transition-colors duration-300">
            Journey
          </Link>
          <Link href="/products" className="text-[#2D2520] hover:text-[#C9B59C] transition-colors duration-300">
            Products
          </Link>
          <Link href="/services" className="text-[#2D2520] hover:text-[#C9B59C] transition-colors duration-300">
            Services
          </Link>
          <Link href="/contact" className="bg-[#C9B59C] text-[#FFFFFF] px-6 py-2 font-medium hover:bg-[#B8A084] transition-colors duration-300">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#2D2520] hover:text-[#bea280] transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#EFE9E3] border-t border-[#C9B59C]/10"
        >
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link 
              href="#journey" 
              className="text-[#2D2520] hover:text-[#C9B59C] transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Journey
            </Link>
            <Link 
              href="/products" 
              className="text-[#2D2520] hover:text-[#C9B59C] transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
            <Link 
              href="/services" 
              className="text-[#2D2520] hover:text-[#C9B59C] transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="/contact" 
              className="bg-[#C9B59C] text-[#F9F8F6] px-6 py-2 font-medium hover:bg-[#d9a955] transition-colors duration-300 rounded"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
