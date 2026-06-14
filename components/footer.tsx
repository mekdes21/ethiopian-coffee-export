'use client'

import { motion } from 'framer-motion'

export function Footer() {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <footer className="bg-[#0d0805] border-t border-[#C9B59C]/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mb-12 md:mb-16"
        >
          {/* About */}
          <div className="space-y-4">
            <h3 className="font-playfair text-base md:text-lg font-bold text-[#C9B59C]">
              ORIGIN
            </h3>
            <p className="text-[#6B6560] text-xs md:text-sm leading-relaxed">
              Premium Ethiopian coffee for the world&apos;s finest roasters and specialty distributors.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-[#2D2520] font-medium text-xs md:text-sm tracking-widest uppercase">
              Navigate
            </h4>
            <div className="space-y-2 text-[#6B6560] text-xs md:text-sm">
              <a href="#journey" className="block hover:text-[#C9B59C] transition-colors">
                Journey
              </a>
              <a href="/products" className="block hover:text-[#C9B59C] transition-colors">
                Products
              </a>
              <a href="/services" className="block hover:text-[#C9B59C] transition-colors">
                Services
              </a>
              <a href="/contact" className="block hover:text-[#C9B59C] transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-[#2D2520] font-medium text-xs md:text-sm tracking-widest uppercase">
              Resources
            </h4>
            <div className="space-y-2 text-[#6B6560] text-xs md:text-sm">
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                Company Profile
              </a>
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                Export Guide
              </a>
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                Certifications
              </a>
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                FAQ
              </a>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-[#2D2520] font-medium text-xs md:text-sm tracking-widest uppercase">
              Legal
            </h4>
            <div className="space-y-2 text-[#6B6560] text-xs md:text-sm">
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block hover:text-[#C9B59C] transition-colors">
                Compliance
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="border-t border-[#C9B59C]/10 pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0"
        >
          <p className="text-[#6B6560] text-xs md:text-xs text-center md:text-left">
            © {new Date().getFullYear()} Origin Coffee. All rights reserved.
          </p>
          <div className="flex items-center gap-4 md:gap-6 text-[#6B6560] text-xs">
            <a href="#" className="hover:text-[#C9B59C] transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-[#C9B59C] transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-[#C9B59C] transition-colors">
              Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
