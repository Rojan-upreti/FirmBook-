'use client'

import { motion } from 'framer-motion'

const modules = [
  {
    name: 'Inventory Management',
    benefit: 'Know exactly what you have, where it is, right now',
  },
  {
    name: 'Order Processing',
    benefit: 'Orders update inventory and accounting automatically',
  },
  {
    name: 'Warehouse Operations',
    benefit: 'Multi-warehouse visibility without the complexity',
  },
  {
    name: 'Returns',
    benefit: 'Returns reverse the transaction chain automatically',
  },
  {
    name: 'Accounting Integration',
    benefit: 'Your books close themselves',
  },
]

export default function SolutionOverview() {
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
            One system. Real-time. Always in sync.
          </h2>
        </motion.div>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
              {['Inventory', 'Orders', 'Warehouse', 'Returns', 'Accounting'].map((step, index) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-3">
                      <span className="text-primary-600 font-semibold">{index + 1}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center">{step}</span>
                  </div>
                  {index < 4 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="hidden md:block w-full h-0.5 bg-primary-300 mx-2"
                    >
                      <motion.div
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 bg-primary-600 rounded-full -mt-1.5"
                      />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">Event-based architecture:</span> Every action triggers updates everywhere, instantly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Modules List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {module.name}
              </h3>
              <p className="text-gray-600">
                {module.benefit}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

