'use client'

import { motion } from 'framer-motion'

const pricingPlans = [
  {
    id: 1,
    name: 'Single Shirt',
    price: 129,
    description: 'Perfect for trying it out',
    features: [
      'One Premium Velric',
      'Free shipping',
      '30-day satisfaction guarantee',
      'Lifetime support',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Color Duo',
    price: 229,
    originalPrice: 258,
    description: 'Best for versatility',
    features: [
      'Two Premium Velrics',
      'Different colors to choose',
      'Free expedited shipping',
      '30-day satisfaction guarantee',
      'Lifetime support',
      'Priority customer service',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Complete Collection',
    price: 449,
    originalPrice: 516,
    description: 'All colors and sizes',
    features: [
      'Four Premium Velrics',
      'All available colors',
      'Free priority shipping',
      '30-day satisfaction guarantee',
      'Lifetime support',
      'VIP customer service',
      'Free care kit included',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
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
      id="pricing"
      className="relative py-20 bg-[#0a0e27] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#a78bfa]/10 to-[#60a5fa]/10 rounded-full blur-3xl top-1/3 left-1/2 -translate-x-1/2"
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
            <span className="text-[#f5f7fa]">Simple,</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            Limited Time Offer: Save up to 20% on bundles. Free shipping on all orders.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              className={`relative group ${
                plan.highlighted ? 'md:scale-105' : ''
              }`}
            >
              {/* Highlighted badge */}
              {plan.highlighted && (
                <motion.div
                  animate={{ rotate: [0, 1, 0] }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
                >
                  <span className="bg-gradient-to-r from-[#f97316] to-[#ec4899] text-white px-4 py-1 rounded-full text-xs font-bold">
                    MOST POPULAR
                  </span>
                </motion.div>
              )}

              {/* Card */}
              <div
                className={`relative h-full rounded-2xl border transition-all duration-300 p-8 flex flex-col ${
                  plan.highlighted
                    ? 'border-[#a78bfa] bg-gradient-to-br from-[#a78bfa]/10 to-[#60a5fa]/5'
                    : 'border-[#1f2937] bg-[#111527]/50 hover:border-[#a78bfa]/50'
                }`}
              >
                {/* Glow effect for highlighted */}
                {plan.highlighted && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#a78bfa]/10 to-transparent opacity-50"
                    animate={{
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                )}

                <div className="relative z-10">
                  {/* Plan name */}
                  <h3 className="text-2xl font-bold text-[#f5f7fa] mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-[#9ca3af] text-sm mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-[#a78bfa]">
                        ${plan.price}
                      </span>
                      {plan.originalPrice && (
                        <span className="text-[#9ca3af] line-through text-sm">
                          ${plan.originalPrice}
                        </span>
                      )}
                    </div>
                    {plan.originalPrice && (
                      <p className="text-[#60a5fa] text-xs font-semibold mt-2">
                        Save ${plan.originalPrice - plan.price}
                      </p>
                    )}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all duration-300 ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] text-white hover:shadow-2xl hover:shadow-[#a78bfa]/40'
                        : 'border border-[#a78bfa] text-[#a78bfa] hover:bg-[#a78bfa]/10'
                    }`}
                  >
                    Get Started
                  </motion.button>

                  {/* Features */}
                  <div className="space-y-4">
                    {plan.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-[#60a5fa] font-bold mt-1">
                          ✓
                        </span>
                        <span className="text-[#9ca3af] text-sm">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center bg-[#111527] border border-[#1f2937] rounded-xl p-8 mb-12"
        >
          <p className="text-[#f5f7fa] font-semibold mb-2">
            🛡️ 30-Day Money-Back Guarantee
          </p>
          <p className="text-[#9ca3af]">
            Not 100% satisfied? Full refund within 30 days. No questions asked.
          </p>
        </motion.div>

        {/* Limited time banner */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 20px rgba(167, 139, 250, 0.2)',
              '0 0 40px rgba(167, 139, 250, 0.4)',
              '0 0 20px rgba(167, 139, 250, 0.2)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="bg-gradient-to-r from-[#a78bfa]/20 to-[#60a5fa]/20 border border-[#a78bfa] rounded-lg p-6 text-center"
        >
          <p className="text-[#a78bfa] font-bold text-lg">
            ⏰ Limited Time Offer - 20% Off Today
          </p>
          <p className="text-[#9ca3af] text-sm mt-2">
            This price is only valid for the next 48 hours. Offer ends soon!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
