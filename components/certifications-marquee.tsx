'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const logos = [
  { name: 'Organic Certified', image: '/certifications/organic.png' },
  { name: 'Fair Trade', image: '/certifications/fairtrade.png' },
  { name: 'Rainforest Alliance', image: '/certifications/rainforest.png' },
  { name: 'Direct Trade', image: '/certifications/directtrade.png' },
  { name: 'Carbon Neutral', image: '/certifications/carbon-neutral.png' },
  { name: 'Regenerative', image: '/certifications/regenerative.png' },
]

export function CertificationsMarquee() {
  return (
    <section className="py-14 md:py-20 bg-[#F9F8F6] border-y border-[#C9B59C]/10 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 md:px-6">

        {/* Title */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-[#C9B59C] text-xs md:text-sm tracking-[0.3em] uppercase">
            Trusted Certifications
          </p>
        </div>

        {/* Marquee wrapper */}
        <div className="relative flex overflow-hidden">

          <motion.div
            className="flex gap-6 md:gap-10 min-w-max"
            animate={{
              x: ['0%', '-50%'],
            }}
            transition={{
              duration: 30,
              ease: 'linear',
              repeat: Infinity,
            }}
          >

            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="group flex-shrink-0 w-40 md:w-48"
              >

                {/* Card */}
                <div className="rounded-2xl border border-[#C9B59C]/15 bg-white/60 backdrop-blur-md shadow-sm group-hover:shadow-md transition-all duration-300 overflow-hidden">

                  {/* Image */}
                  <div className="relative h-24 md:h-28 bg-white">
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Label */}
                  <div className="px-3 py-3 text-center border-t border-[#C9B59C]/10">
                    <span className="text-[#2D2520] text-xs font-medium tracking-wide">
                      {logo.name}
                    </span>
                  </div>

                </div>

              </div>
            ))}

          </motion.div>

        </div>

      </div>
    </section>
  )
}