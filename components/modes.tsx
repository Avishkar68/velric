'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const modes = [
  {
    id: 1,
    title: 'Office Mode',
    description: 'Polished and professional for boardroom confidence',
    image: '/office-mode.jpg',
    color: 'from-[#a78bfa]',
  },
  {
    id: 2,
    title: 'Party Mode',
    description: 'Sleek and stylish for nights out',
    image: '/party-mode.jpg',
    color: 'from-[#60a5fa]',
  },
  {
    id: 3,
    title: 'Gym Mode',
    description: 'Breathable and flexible for intense workouts',
    image: '/gym-mode.jpg',
    color: 'from-[#7c3aed]',
  },
  {
    id: 4,
    title: 'Festival Mode',
    description: 'Comfortable and trendy for outdoor adventures',
    image: '/festival-mode.jpg',
    color: 'from-[#ec4899]',
  },
  {
    id: 5,
    title: 'Casual Mode',
    description: 'Relaxed fit for everyday comfort',
    image: '/casual-mode.jpg',
    color: 'from-[#f97316]',
  },
  {
    id: 6,
    title: 'Sports Mode',
    description: 'Performance fabric for active lifestyle',
    image: '/sports-mode.jpg',
    color: 'from-[#06b6d4]',
  },
]

export default function Modes() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="modes"
      className="relative py-20 bg-[#0a0e27] overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#a78bfa]/10 to-transparent rounded-full blur-3xl -bottom-20 -left-20"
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="text-[#f5f7fa]">Built for</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
              Every Version of You
            </span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            One versatile shirt, six perfect scenarios. Transform your wardrobe with a single piece that adapts to your life.
          </p>
        </motion.div>

        {/* Modes grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {modes.map((mode) => (
            <motion.div
              key={mode.id}
              variants={itemVariants}
              onMouseEnter={() => setHoveredId(mode.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative cursor-pointer"
            >
              {/* Card background */}
              <motion.div
                animate={{
                  boxShadow:
                    hoveredId === mode.id
                      ? '0 0 40px rgba(167, 139, 250, 0.3)'
                      : '0 0 0px rgba(0, 0, 0, 0)',
                }}
                className="relative h-80 rounded-2xl overflow-hidden border border-[#1f2937] bg-[#111527] p-6 flex flex-col justify-between transition-all duration-300"
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#a78bfa]/5 to-transparent" />

                {/* Image */}
                <motion.div
                  animate={{
                    scale: hoveredId === mode.id ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <Image
                    src={mode.image}
                    alt={mode.title}
                    fill
                    className="object-cover transition-all duration-300"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/50 to-transparent" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    animate={{
                      y: hoveredId === mode.id ? -5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold text-[#f5f7fa] mb-2">
                      {mode.title}
                    </h3>
                    <p className="text-[#9ca3af] text-sm">
                      {mode.description}
                    </p>
                  </motion.div>

                  {/* Glow accent on hover */}
                  <motion.div
                    animate={{
                      opacity: hoveredId === mode.id ? 1 : 0,
                      y: hoveredId === mode.id ? 0 : 10,
                    }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 inline-block"
                  >
                    <span className="text-sm font-semibold text-[#a78bfa] flex items-center gap-2">
                      Explore
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14M12 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </motion.div>
                </div>

                {/* Border glow effect */}
                <motion.div
                  animate={{
                    opacity: hoveredId === mode.id ? 1 : 0,
                  }}
                  className="absolute inset-0 rounded-2xl border border-[#a78bfa] pointer-events-none"
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid md:grid-cols-4 gap-6 px-6 md:px-0"
        >
          {[
            { label: 'Sweat Resistant', icon: '💧' },
            { label: 'Stretch Fit', icon: '⚡' },
            { label: 'Premium Fabric', icon: '✨' },
            { label: 'All-Day Comfort', icon: '🌟' },
          ].map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 bg-[#111527] border border-[#1f2937] rounded-lg p-4"
            >
              <span className="text-2xl">{badge.icon}</span>
              <span className="text-[#f5f7fa] font-semibold text-sm">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
