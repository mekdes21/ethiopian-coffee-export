'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Image from 'next/image'

const coffeeVarieties = [
  {
    name: 'Yirgacheffe',
    origin: 'Southern Ethiopia',
    altitude: '1,900-2,200m',
    flavor: 'Floral, Citrus, Jasmine',
    process: 'Washed',
    image: '/coffee-yirgacheffe.png',
  },
  {
    name: 'Sidamo',
    origin: 'Arsi Region',
    altitude: '1,800-2,100m',
    flavor: 'Berries, Wine, Spice',
    process: 'Washed',
    image: '/coffee-sidamo.png',
  },
  {
    name: 'Guji',
    origin: 'Eastern Highlands',
    altitude: '1,700-2,000m',
    flavor: 'Blueberry, Chocolate, Honey',
    process: 'Natural',
    image: '/coffee-guji.png',
  },
  {
    name: 'Limu',
    origin: 'Southwest Region',
    altitude: '1,600-1,900m',
    flavor: 'Fruity, Nutty, Caramel',
    process: 'Washed',
    image: '/coffee-limu.png',
  },
  {
    name: 'Harrar',
    origin: 'Eastern Plateau',
    altitude: '1,500-1,800m',
    flavor: 'Dried Fruit, Wine, Jasmine',
    process: 'Natural',
    image: '/coffee-harrar.png',
  },
]

export function ProductCatalog() {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section className="py-16 md:py-32 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-3">
            Regional Specialties
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#2D2520] mb-4">
            Premium Ethiopian Varieties
          </h2>
          <div className="w-12 md:w-24 h-1 bg-gradient-to-r from-[#C9B59C] to-transparent mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6"
        >
          {coffeeVarieties.map((variety, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg h-40 md:h-80 mb-3 md:mb-4 bg-[#EFE9E3]">
                {/* Image with gradient overlay */}
                <div className="relative w-full h-full bg-gradient-to-b from-[#C9B59C]/10 via-transparent to-[#F9F8F6] flex items-center justify-center">
                  <div className="text-3xl md:text-6xl opacity-40 group-hover:opacity-60 transition-opacity duration-300">
                    ☕
                  </div>
                </div>

                {/* Overlay Content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-[#F9F8F6] via-[#F9F8F6]/50 to-transparent flex flex-col justify-end p-2 md:p-4"
                >
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex flex-wrap gap-1 md:gap-2">
                      <span className="inline-block bg-[#C9B59C]/20 border border-[#C9B59C]/40 text-[#C9B59C] text-xs px-2 py-1 rounded">
                        {variety.altitude}
                      </span>
                      <span className="inline-block bg-[#2E7D32]/20 border border-[#2E7D32]/40 text-[#2E7D32] text-xs px-2 py-1 rounded">
                        {variety.process}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Hover Button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute top-2 md:top-4 right-2 md:right-4 p-1.5 md:p-2 bg-[#C9B59C]/20 hover:bg-[#C9B59C]/40 backdrop-blur-sm rounded-full transition-colors duration-300 text-[#2D2520]"
                >
                  <Heart className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Card Details */}
              <div className="space-y-2 md:space-y-3">
                <h3 className="font-cormorant text-lg md:text-2xl font-bold text-[#2D2520] group-hover:text-[#C9B59C] transition-colors duration-300">
                  {variety.name}
                </h3>
                <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
                  <p className="text-[#6B6560]">
                    <span className="text-[#C9B59C] font-medium">Origin:</span> {variety.origin}
                  </p>
                  <p className="text-[#6B6560]">
                    <span className="text-[#C9B59C] font-medium">Flavor:</span> {variety.flavor}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full py-2 border border-[#C9B59C]/40 text-[#C9B59C] hover:bg-[#C9B59C]/10 hover:border-[#C9B59C] transition-all duration-300 font-medium text-sm"
              >
                Request Sample Lot
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
