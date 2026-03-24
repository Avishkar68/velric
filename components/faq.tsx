'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const faqs = [
  {
    id: 1,
    question: 'Will the shirt fit me?',
    answer:
      'We offer sizes XS to 3XL with a comfortable fit. Our premium stretch fabric adapts to your body. If it doesn\'t fit perfectly, we have a 30-day return policy.',
  },
  {
    id: 2,
    question: 'How do I care for the shirt?',
    answer:
      'Machine wash cold with similar colors. Tumble dry on low or hang dry. The wrinkle-free fabric requires minimal ironing. Treated water stains and sweat marks wash out easily.',
  },
  {
    id: 3,
    question: 'Is the sweat-resistant technology permanent?',
    answer:
      'Yes! The technology is built into the fabric fibers and lasts through 200+ washes. It won\'t fade with normal care and washing.',
  },
  {
    id: 4,
    question: 'Can I wear it for swimming or water sports?',
    answer:
      'While the fabric dries quickly, it\'s not designed as a swim shirt. However, it\'s perfect for post-workout activities and beach hangouts.',
  },
  {
    id: 5,
    question: 'What\'s your shipping time?',
    answer:
      'Standard shipping is 5-7 business days. We offer expedited shipping (2-3 days) and overnight shipping. All orders come with free standard shipping.',
  },
  {
    id: 6,
    question: 'Do you offer bulk orders for corporate gifts?',
    answer:
      'Absolutely! We offer special bulk discounts for orders of 10+ units. Contact our sales team at corporate@versashirt.com for custom quotes.',
  },
]

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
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
    <section className="relative py-20 bg-gradient-to-b from-[#0a0e27] to-[#0f1425]">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#60a5fa]/10 to-transparent rounded-full blur-3xl -bottom-20 right-0"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#f5f7fa]">Frequently Asked</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-[#9ca3af] text-lg">
            Everything you need to know about VersaShirt
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              variants={itemVariants}
              className="group"
            >
              <motion.button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                whileHover={{ x: 5 }}
                className="w-full relative p-6 rounded-xl border border-[#1f2937] bg-[#111527] hover:border-[#a78bfa]/50 transition-all duration-300 text-left group"
              >
                {/* Background gradient */}
                <motion.div
                  animate={{
                    opacity: openId === faq.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#a78bfa]/5 to-transparent pointer-events-none"
                />

                {/* Content */}
                <div className="relative z-10 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[#f5f7fa] max-w-4xl text-balance">
                    {faq.question}
                  </h3>
                  <motion.svg
                    animate={{
                      rotate: openId === faq.id ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-6 text-[#a78bfa] flex-shrink-0 ml-4"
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
                  </motion.svg>
                </div>

                {/* Border glow */}
                <motion.div
                  animate={{
                    opacity: openId === faq.id ? 1 : 0,
                  }}
                  className="absolute inset-0 rounded-xl border border-[#a78bfa] pointer-events-none"
                />
              </motion.button>

              {/* Answer */}
              <AnimatePresence mode="wait">
                {openId === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 border border-t-0 border-[#1f2937] bg-[#0f1425] rounded-b-xl">
                      <p className="text-[#9ca3af] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-[#9ca3af] mb-4">
            Didn't find your answer?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#a78bfa] font-semibold hover:underline"
          >
            Contact our support team →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
