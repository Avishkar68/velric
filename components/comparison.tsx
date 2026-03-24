'use client'

import { motion } from 'framer-motion'

const comparisonData = [
  {
    feature: 'Material',
    normal: 'Cotton/Polyester blend',
    ourShirt: 'Premium Performance Fabric™',
  },
  {
    feature: 'Versatility',
    normal: 'Limited to 1-2 occasions',
    ourShirt: 'Works everywhere',
  },
  {
    feature: 'Sweat Protection',
    normal: 'Visible stains in 2-3 hours',
    ourShirt: '12+ hour protection',
  },
  {
    feature: 'Durability',
    normal: 'Fades after 20 washes',
    ourShirt: '200+ washes, like new',
  },
  {
    feature: 'Wrinkle Resistance',
    normal: 'Wrinkles easily',
    ourShirt: 'Stays crisp all day',
  },
  {
    feature: 'Price per Occasion',
    normal: '$30-50 per shirt',
    ourShirt: '$2-4 per wear',
  },
]

export default function Comparison() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="relative py-20 bg-[#0a0e27] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute w-80 h-80 bg-gradient-to-r from-[#7c3aed]/10 to-transparent rounded-full blur-3xl -top-40 left-1/2"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#f5f7fa]">Why Choose</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
              Velric?
            </span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            One shirt replaces your entire casual wardrobe. Smarter investment, better value.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="overflow-hidden rounded-2xl border border-[#1f2937] bg-[#111527]/50 backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Headers */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-1 p-6 bg-[#0f1425] border-r border-b md:border-b border-[#1f2937]"
            >
              <h3 className="text-lg font-bold text-[#f5f7fa]">Feature</h3>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="md:col-span-1 p-6 bg-[#0f1425] border-r border-b md:border-b border-[#1f2937]"
            >
              <h3 className="text-lg font-bold text-[#f5f7fa]">
                <span className="line-through text-[#9ca3af]">Normal Shirts</span>
              </h3>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="md:col-span-1 p-6 bg-gradient-to-r from-[#a78bfa]/10 to-[#60a5fa]/10 border-b border-[#1f2937]"
            >
              <h3 className="text-lg font-bold text-[#a78bfa]">
                ✨ Velric
              </h3>
            </motion.div>

            {/* Rows */}
            {comparisonData.map((row, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="contents"
              >
                <div className="p-6 border-r border-b border-[#1f2937] text-[#f5f7fa] font-semibold">
                  {row.feature}
                </div>
                <div className="p-6 border-r border-b border-[#1f2937] text-[#9ca3af]">
                  {row.normal}
                </div>
                <div className="p-6 border-b border-[#1f2937] text-[#a78bfa]">
                  <div className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    {row.ourShirt}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-[#9ca3af] text-lg mb-6">
            Stop buying multiple shirts. One Velric is all you need.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#a78bfa]/40 transition-all duration-300"
          >
            Shop Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
