'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: 'Cut reconciliation time by 80%. Our finance team went from spending 3 days every month-end to just a few hours.',
    author: 'Sarah Chen',
    title: 'CFO',
    company: 'Pacific Distributors',
  },
  {
    quote: 'Real-time sync means we can make decisions based on current data, not last week\'s numbers. Game changer.',
    author: 'Michael Rodriguez',
    title: 'Operations Director',
    company: 'Global Imports Co.',
  },
  {
    quote: 'We were live in 3 weeks. With our previous ERP, it took 6 months. The difference is night and day.',
    author: 'Jennifer Park',
    title: 'VP of Finance',
    company: 'Metro Supply Chain',
  },
]

const metrics = [
  { value: '3 weeks', label: 'Average onboarding' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '<2 seconds', label: 'Real-time sync latency' },
]

export default function SocialProof() {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-lg text-gray-600 mb-2">Trusted by</p>
          <p className="text-3xl font-bold text-gray-900">200+ B2B companies</p>
        </motion.div>

        {/* Metrics */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {metric.value}
              </div>
              <div className="text-gray-600">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg p-6 border border-gray-200"
            >
              <p className="text-gray-700 mb-4 italic">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold text-gray-900">
                  {testimonial.author}
                </p>
                <p className="text-sm text-gray-600">
                  {testimonial.title}, {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

