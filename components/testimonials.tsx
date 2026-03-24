'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    name: 'Marcus Chen',
    role: 'Product Manager',
    content: 'This shirt has completely transformed my wardrobe. I wear it to the office, gym, and weekend brunches. Best purchase ever.',
    rating: 5,
    initials: 'MC',
  },
  {
    id: 2,
    name: 'David Rodriguez',
    role: 'Entrepreneur',
    content: 'I travel constantly. This one shirt packed gives me options for any situation. The fabric quality is unmatched.',
    rating: 5,
    initials: 'DR',
  },
  {
    id: 3,
    name: 'James Thompson',
    role: 'Fitness Coach',
    content: 'The sweat-resistant technology is incredible. Works perfectly for intense workouts and still looks fresh afterward.',
    rating: 5,
    initials: 'JT',
  },
  {
    id: 4,
    name: 'Alex Kim',
    role: 'Creative Director',
    content: 'Perfect blend of style and functionality. Gets compliments everywhere I go. Worth every penny.',
    rating: 5,
    initials: 'AK',
  },
  {
    id: 5,
    name: 'Michael Wright',
    role: 'CEO',
    content: 'As someone who values efficiency, this shirt is a game-changer. One piece, infinite possibilities.',
    rating: 5,
    initials: 'MW',
  },
  {
    id: 6,
    name: 'Ryan Johnson',
    role: 'Athlete',
    content: 'Superior comfort and performance. Tested it through marathons and board meetings. Highly recommend!',
    rating: 5,
    initials: 'RJ',
  },
]

export default function Testimonials() {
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
      id="testimonials"
      className="relative py-20 bg-gradient-to-b from-[#0a0e27] to-[#111527]"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-96 h-96 bg-gradient-to-r from-[#ec4899]/10 to-transparent rounded-full blur-3xl -bottom-20 -right-20"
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
            <span className="text-[#f5f7fa]">Loved by</span>
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent">
              Thousands of Happy Customers
            </span>
          </h2>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative p-6 rounded-xl border border-[#1f2937] bg-[#111527] hover:border-[#a78bfa]/50 transition-all duration-300 h-full flex flex-col">
                {/* Gradient overlay on hover */}
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#a78bfa]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-[#f97316]">
                        ★
                      </span>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-[#9ca3af] mb-6 flex-grow italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-[#1f2937]">
                    {/* Avatar */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#60a5fa] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
                    >
                      {testimonial.initials}
                    </motion.div>

                    {/* Author info */}
                    <div>
                      <p className="text-[#f5f7fa] font-semibold text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-[#9ca3af] text-xs">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Border glow */}
                <motion.div
                  className="absolute inset-0 rounded-xl border border-transparent group-hover:border-[#a78bfa] transition-all duration-300 pointer-events-none"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid md:grid-cols-3 gap-6 text-center"
        >
          {[
            { stat: '50K+', label: 'Happy Customers' },
            { stat: '4.9/5', label: 'Average Rating' },
            { stat: '98%', label: 'Would Recommend' },
          ].map((item, index) => (
            <div key={index} className="p-6">
              <motion.p
                whileInView={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] bg-clip-text text-transparent mb-2"
              >
                {item.stat}
              </motion.p>
              <p className="text-[#9ca3af]">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
