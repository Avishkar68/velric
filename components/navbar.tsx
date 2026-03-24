'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-[#0a0e27]/80 backdrop-blur-lg border-b border-[#1f2937]'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent"
        >
          Velric
        </motion.div>

        {/* Nav Links */}
        <div className="hidden md:flex gap-8 items-center">
          <a
            href="#features"
            className="text-[#9ca3af] hover:text-[#f5f7fa] transition-colors text-sm font-medium"
          >
            Features
          </a>
          <a
            href="#modes"
            className="text-[#9ca3af] hover:text-[#f5f7fa] transition-colors text-sm font-medium"
          >
            Use Cases
          </a>
          <a
            href="#testimonials"
            className="text-[#9ca3af] hover:text-[#f5f7fa] transition-colors text-sm font-medium"
          >
            Testimonials
          </a>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const element = document.getElementById('pricing')
            element?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white px-6 py-2 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-[#a78bfa]/30 transition-all duration-300"
        >
          Buy Now
        </motion.button>
      </div>
    </motion.nav>
  )
}
