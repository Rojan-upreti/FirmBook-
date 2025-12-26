'use client'

import { motion } from 'framer-motion'

const icpProfiles = [
  {
    title: 'Mid-market B2B distributors',
    size: '10-500 employees, $5M-$100M revenue',
    challenges: [
      'Outgrowing spreadsheets and basic tools',
      'Struggling with inventory-accounting sync',
      'Need real-time visibility across operations',
    ],
    solution: 'Real-time ERP that scales with growth, eliminating manual reconciliation work.',
  },
  {
    title: 'Importers with complex logistics',
    size: 'Multi-warehouse, multi-currency, multi-channel',
    challenges: [
      'Managing inventory across multiple locations',
      'Complex currency and tax requirements',
      'Coordinating orders across channels',
    ],
    solution: 'Unified system that handles complexity automatically, with real-time sync across all locations and currencies.',
  },
  {
    title: 'Growing sellers',
    size: 'Outgrowing spreadsheets, not ready for enterprise bloat',
    challenges: [
      'Spreadsheets are breaking under scale',
      'Need professional tools without complexity',
      'Want fast implementation, not months of setup',
    ],
    solution: 'Modern ERP that scales with you, with onboarding in weeks not months, and a UI your team will actually use.',
  },
]

export default function IdealCustomerProfile() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Built for businesses like yours
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {icpProfiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {profile.title}
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                {profile.size}
              </p>
              
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">Key challenges:</p>
                <ul className="space-y-2 mb-4">
                  {profile.challenges.map((challenge, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-2">How we solve it:</p>
                <p className="text-sm text-gray-600">
                  {profile.solution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Not sure if it's a fit?
          </p>
          <a href="#contact" className="text-primary-600 font-semibold hover:text-primary-700 underline">
            Talk to us
          </a>
        </motion.div>
      </div>
    </section>
  )
}

