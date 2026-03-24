'use client'

import { motion } from 'framer-motion'

const features = [
  {
    id: 1,
    title: 'Breathable Fabric',
    description: 'Advanced moisture-wicking technology keeps you cool and dry',
    icon: '🌬️',
  },
  {
    id: 2,
    title: 'Sweat Proof',
    description: 'Engineered to prevent sweat stains and discoloration',
    icon: '🛡️',
  },
  {
    id: 3,
    title: 'Wrinkle Free',
    description: 'Maintain a crisp, fresh look throughout the day',
    icon: '✨',
  },
  {
    id: 4,
    title: 'Flexible Fit',
    description: 'Premium stretch blend adapts to your body movements',
    icon: '⚡',
  },
  {
    id: 5,
    title: 'Durable Design',
    description: 'Built to last through years of wear and washing',
    icon: '💪',
  },
  {
    id: 6,
    title: 'Easy Care',
    description: 'Machine washable and fast-drying for convenience',
    icon: '🧺',
  },
]

export default function Features() {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="features"
      className="relative py-20 bg-gradient-to-b from-[#0a0e27] to-[#0f1425]"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-80 h-80 bg-gradient-to-r from-[#60a5fa]/10 to-transparent rounded-full blur-3xl top-1/4 right-0"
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
            <span className="text-[#f5f7fa]">Engineered for</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
              Performance & Comfort
            </span>
          </h2>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              {/* Card */}
              <div className="relative p-6 rounded-xl border border-[#1f2937] bg-[#111527]/50 backdrop-blur-sm hover:border-[#a78bfa]/50 transition-all duration-300 h-full">
                {/* Gradient background on hover */}
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#a78bfa]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="text-4xl mb-4 inline-block"
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#f5f7fa] mb-2">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#9ca3af] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Border glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl border border-transparent group-hover:border-[#a78bfa] transition-all duration-300 pointer-events-none"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
