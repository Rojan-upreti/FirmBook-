'use client'

import { motion } from 'framer-motion'

const differentiators = [
  {
    title: 'Real-time inventory ↔ accounting',
    description: 'No more month-end surprises. Your COGS updates as inventory moves.',
  },
  {
    title: 'Automation-first',
    description: 'Workflows that learn your business, not the other way around.',
  },
  {
    title: 'Fast onboarding',
    description: 'Go live in weeks, not months. Your team will actually use it.',
  },
]

const comparisons = [
  {
    competitor: 'NetSuite alternative',
    message: 'Real-time sync without the enterprise bloat',
  },
  {
    competitor: 'Odoo alternative',
    message: 'Modern architecture, not open-source complexity',
  },
  {
    competitor: 'Zoho alternative',
    message: 'Purpose-built for B2B, not a suite of everything',
  },
]

export default function Differentiation() {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Built for speed, not bureaucracy
          </h2>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {comparisons.map((comp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 border border-gray-200"
            >
              <div className="text-sm font-semibold text-gray-500 mb-2">
                {comp.competitor}
              </div>
              <div className="text-lg font-semibold text-gray-900">
                {comp.message}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Differentiators */}
        <div className="grid md:grid-cols-3 gap-8">
          {differentiators.map((diff, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {diff.title}
              </h3>
              <p className="text-gray-600">
                {diff.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

