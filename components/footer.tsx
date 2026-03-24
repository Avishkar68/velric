'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <footer className="relative bg-[#0a0e27] border-t border-[#1f2937] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#a78bfa]/5 to-transparent rounded-full blur-3xl top-0 left-1/2 -translate-x-1/2"
        />
      </div>

      <div className="relative z-10">
        {/* Main content */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-12 mb-12"
          >
            {/* Brand */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent mb-4">
                VersaShirt
              </h3>
              <p className="text-[#9ca3af] text-sm mb-4">
                The versatile shirt for every occasion. Transform your wardrobe today.
              </p>
              {/* Social links */}
              <div className="flex gap-4">
                {['X', 'Instagram', 'LinkedIn'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 rounded-full bg-[#111527] border border-[#1f2937] flex items-center justify-center text-[#a78bfa] hover:border-[#a78bfa] transition-colors text-xs font-semibold"
                  >
                    {social[0]}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Product */}
            <motion.div variants={itemVariants}>
              <h4 className="text-[#f5f7fa] font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Sizing Guide', 'Colors', 'Bundle Deals'].map(
                  (link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 5 }}
                        className="text-[#9ca3af] hover:text-[#a78bfa] transition-colors text-sm"
                      >
                        {link}
                      </motion.a>
                    </li>
                  )
                )}
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div variants={itemVariants}>
              <h4 className="text-[#f5f7fa] font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {['About Us', 'Blog', 'Careers', 'Press'].map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-[#9ca3af] hover:text-[#a78bfa] transition-colors text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div variants={itemVariants}>
              <h4 className="text-[#f5f7fa] font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                {[
                  'Contact Us',
                  'FAQ',
                  'Shipping Info',
                  'Returns & Exchanges',
                ].map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-[#9ca3af] hover:text-[#a78bfa] transition-colors text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-px bg-gradient-to-r from-transparent via-[#1f2937] to-transparent mb-8"
          />

          {/* Bottom */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between"
          >
            <motion.p
              variants={itemVariants}
              className="text-[#9ca3af] text-sm text-center md:text-left mb-4 md:mb-0"
            >
              © 2024 VersaShirt. All rights reserved.
            </motion.p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex gap-6"
            >
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(
                (link) => (
                  <motion.a
                    key={link}
                    variants={itemVariants}
                    href="#"
                    className="text-[#9ca3af] hover:text-[#a78bfa] transition-colors text-sm"
                  >
                    {link}
                  </motion.a>
                )
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom gradient line */}
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="h-px bg-gradient-to-r from-[#a78bfa] via-[#60a5fa] to-[#7c3aed]"
        />
      </div>
    </footer>
  )
}
