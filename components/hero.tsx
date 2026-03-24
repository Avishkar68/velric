'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const scenarios = [
  { id: 1, title: 'Office', image: '/office-mode.jpg' },
  { id: 2, title: 'Party', image: '/party-mode.jpg' },
  { id: 3, title: 'Gym', image: '/gym-mode.jpg' },
  { id: 4, title: 'Festival', image: '/festival-mode.jpg' },
]

export default function Hero() {
  const [currentScenario, setCurrentScenario] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScenario((prev) => (prev + 1) % scenarios.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen bg-[#0a0e27] overflow-hidden mt-20 pt-20">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#a78bfa]/20 to-[#60a5fa]/20 rounded-full blur-3xl -top-20 -left-20"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#7c3aed]/20 to-[#f97316]/20 rounded-full blur-3xl bottom-0 right-0"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-screen flex flex-col items-center justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl"
        >
          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-balance"
          >
            <span className="text-[#f5f7fa]">One Shirt.</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#7c3aed] bg-clip-text text-transparent">
              Every Occasion.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[#9ca3af] mb-8 max-w-2xl mx-auto text-balance"
          >
            From office meetings to gym sessions — this is the only shirt you'll ever need. Premium fabric, versatile design, unlimited possibilities.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex gap-4 justify-center mb-16 flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-[#a78bfa]/40 transition-all duration-300"
            >
              Buy Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('modes')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="border border-[#a78bfa] text-[#a78bfa] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#a78bfa]/10 transition-all duration-300"
            >
              See How It Works
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Dynamic Product Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full max-w-2xl"
        >
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-[#1f2937] bg-[#111527] p-8">
            {/* Background gradient for card */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#a78bfa]/10 to-[#60a5fa]/10" />

            {/* Image carousel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScenario}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative w-full h-full"
              >
                <Image
                  src={scenarios[currentScenario].image}
                  alt={scenarios[currentScenario].title}
                  fill
                  className="object-cover rounded-xl"
                />
                {/* Overlay text */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <p className="text-white font-semibold">
                    {scenarios[currentScenario].title} Mode
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Scenario indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {scenarios.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentScenario(index)}
                  whileHover={{ scale: 1.2 }}
                  className={`h-2 rounded-full transition-all ${index === currentScenario
                      ? 'w-8 bg-[#a78bfa]'
                      : 'w-2 bg-[#1f2937] hover:bg-[#9ca3af]'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 flex gap-4 justify-center flex-wrap text-sm text-[#9ca3af]"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#60a5fa] rounded-full" />
              Sweat Resistant
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#a78bfa] rounded-full" />
              Stretch Fit
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#7c3aed] rounded-full" />
              Premium Fabric
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#f97316] rounded-full" />
              All-Day Comfort
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#9ca3af]"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  )
}

import { AnimatePresence } from 'framer-motion'
