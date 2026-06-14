'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import { Leaf, Droplet, Wind } from 'lucide-react'
import { SampleLotModal } from '@/components/sample-lot-modal'
import Image from 'next/image'

const coffeeOrigins = [
  {
    name: 'Yirgacheffe',
    region: 'Southern Ethiopia',
    image: '/coffee-yirgacheffe.png',
    altitude: '1,900-2,200m',
    flavor: ['Floral', 'Citrus', 'Jasmine'],
    process: 'Washed',
    harvest: 'October - December',
    characteristics:
      'Bright acidity, delicate floral notes, and tea-like body make Yirgacheffe the preferred origin for specialty roasters seeking complex, nuanced profiles.',
    tasting: 'Jasmine flowers, bergamot tea, crisp citrus finish',
    availability: 'Year-round',
  },
  {
    name: 'Sidamo',
    region: 'Arsi Region',
    image: '/coffee-sidamo.png',
    altitude: '1,800-2,100m',
    flavor: ['Berries', 'Wine', 'Spice'],
    process: 'Washed',
    harvest: 'November - January',
    characteristics:
      'Rich, full-bodied cups with pronounced berry notes and subtle wine-like qualities. Exceptional complexity in filter preparation.',
    tasting: 'Blueberry, dried plum, clove spice, wine undertones',
    availability: 'Year-round',
  },
  {
    name: 'Guji',
    region: 'Eastern Highlands',
    image: '/coffee-guji.png',
    altitude: '1,700-2,000m',
    flavor: ['Blueberry', 'Chocolate', 'Honey'],
    process: 'Natural',
    harvest: 'September - November',
    characteristics:
      'Natural process delivery creates deeper body with intense fruit sweetness. Perfect for those seeking bold, expressive profiles.',
    tasting: 'Blueberry jam, dark chocolate, honeyed sweetness',
    availability: 'Seasonal (Oct - Apr)',
  },
  {
    name: 'Limu',
    region: 'Southwest Region',
    image: '/coffee-limu.png',
    altitude: '1,600-1,900m',
    flavor: ['Fruity', 'Nutty', 'Caramel'],
    process: 'Washed',
    harvest: 'October - December',
    characteristics:
      'Balanced acidity with smooth body. Notes of tropical fruit and roasted nuts provide excellent versatility across brewing methods.',
    tasting: 'Mango, hazelnut, caramel sweetness, smooth finish',
    availability: 'Year-round',
  },
  {
    name: 'Harrar',
    region: 'Eastern Plateau',
    image: '/coffee-harrar.png',
    altitude: '1,500-1,800m',
    flavor: ['Dried Fruit', 'Wine', 'Jasmine'],
    process: 'Natural',
    harvest: 'September - October',
    characteristics:
      'Traditional natural processing yields distinctive wild, complex profile with pronounced fruity and floral characteristics.',
    tasting: 'Dried apricot, wine-like body, jasmine florals',
    availability: 'Seasonal (Sep - Mar)',
  },
]

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<{
    name: string
    region: string
  } | null>(null)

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
            className="text-center mb-8 md:mb-16"
          >
            <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-3">
              Our Catalog
            </p>
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-[#2D2520] mb-4">
              Single-Origin Specialties
            </h1>
            <p className="text-[#6B6560] text-base md:text-lg max-w-2xl mx-auto">
              Five distinct regional profiles, each representing the terroir, altitude, and traditions of Ethiopia&apos;s premier coffee-growing regions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-12 md:space-y-16">
            {coffeeOrigins.map((origin, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${index % 2 === 1 ? 'md:direction-rtl' : ''}`}
              >
                {/* Image Side */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                  className={index % 2 === 1 ? 'order-2' : 'order-1'}
                >
                  <div className="relative h-64 md:h-96 rounded-lg overflow-hidden bg-gradient-to-br from-[#C9B59C]/10 to-[#2E7D32]/10 border border-[#C9B59C]/20 flex items-center justify-center">
                    <Image
  src={origin.image}
  alt={origin.name}
  fill
  className="object-cover"
/>
                  </div>
                </motion.div>

                {/* Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                  className={index % 2 === 1 ? 'order-1' : 'order-2'}
                >
                  <div className="space-y-6">
                    {/* Header */}
                    <div>
                      <p className="text-[#C9B59C] text-xs md:text-sm font-medium tracking-widest uppercase mb-2">
                        {origin.region}
                      </p>
                      <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#2D2520] mb-3">
                        {origin.name}
                      </h2>
                      <div className="w-8 md:w-12 h-1 bg-gradient-to-r from-[#C9B59C] to-transparent"></div>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                      <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded p-3 md:p-4">
                        <p className="text-[#6B6560] text-xs uppercase tracking-widest mb-2">Altitude</p>
                        <p className="text-[#2D2520] font-cormorant text-sm md:text-base break-words">{origin.altitude}</p>
                      </div>
                      <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded p-3 md:p-4">
                        <p className="text-[#6B6560] text-xs uppercase tracking-widest mb-2">Process</p>
                        <p className="text-[#2D2520] font-cormorant text-sm md:text-base break-words">{origin.process}</p>
                      </div>
                      <div className="bg-[#EFE9E3] border border-[#C9B59C]/20 rounded p-3 md:p-4">
                        <p className="text-[#6B6560] text-xs uppercase tracking-widest mb-2">Harvest</p>
                        <p className="text-[#2D2520] font-cormorant text-sm md:text-base break-words">{origin.harvest}</p>
                      </div>
                    </div>

                    {/* Flavor Profile */}
                    <div>
                      <p className="text-[#C9B59C] text-xs uppercase tracking-widest mb-3 font-medium">
                        Flavor Profile
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {origin.flavor.map((note, i) => (
                          <span
                            key={i}
                            className="px-3 md:px-4 py-1 md:py-2 bg-[#C9B59C]/10 border border-[#C9B59C]/30 text-[#C9B59C] rounded text-xs md:text-sm font-medium"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <p className="text-[#2D2520] text-sm md:text-base leading-relaxed mb-3">
                        {origin.characteristics}
                      </p>
                      <div className="space-y-2">
                        <p className="text-[#6B6560] text-xs md:text-sm">
                          <span className="text-[#C9B59C] font-medium">Tasting Notes:</span> {origin.tasting}
                        </p>
                        <p className="text-[#6B6560] text-sm">
                          <span className="text-[#C9B59C] font-medium">Availability:</span> {origin.availability}
                        </p>
                      </div>
                    </div>

                    {/* CTA */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedProduct({ name: origin.name, region: origin.region })}
                      className="mt-6 px-8 py-3 bg-[#C9B59C] text-[#F9F8F6] font-bold rounded text-sm tracking-wide hover:bg-[#E8B857] transition-colors duration-300"
                    >
                      Request Sample Lot
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Information */}
      <section className="py-16 md:py-32 bg-[#EFE9E3] border-t border-[#C9B59C]/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h3 className="font-playfair text-3xl md:text-4xl font-bold text-[#2D2520] mb-4">
              Export Standard Details
            </h3>
            <p className="text-[#6B6560] text-sm md:text-base">
              All lots meet international quality standards and certification requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {[
              {
                icon: Leaf,
                title: 'Organic Certified',
                desc: 'All origins certified organic by international bodies with full traceability',
              },
              {
                icon: Droplet,
                title: 'Direct Trade',
                desc: 'Direct relationships with farming cooperatives ensuring fair compensation',
              },
              {
                icon: Wind,
                title: 'Altitude Selection',
                desc: 'High-altitude cultivation for superior flavor complexity and acidity',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#F9F8F6] border border-[#C9B59C]/20 rounded-lg p-6 md:p-8 text-center"
              >
                <item.icon className="w-10 md:w-12 h-10 md:h-12 text-[#C9B59C] mx-auto mb-3 md:mb-4" />
                <h4 className="font-cormorant text-lg md:text-xl font-bold text-[#2D2520] mb-2">
                  {item.title}
                </h4>
                <p className="text-[#6B6560] text-xs md:text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Sample Lot Modal */}
      {selectedProduct && (
        <SampleLotModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          productName={selectedProduct.name}
          productRegion={selectedProduct.region}
        />
      )}
    </main>
  )
}
