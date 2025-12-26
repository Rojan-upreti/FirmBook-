'use client'

import { motion } from 'framer-motion'

const problems = [
  {
    title: 'Inventory numbers don\'t match your books',
    description: 'Your warehouse says you have 500 units. Your accounting says 450. Which one is right? You spend hours trying to figure it out.',
    icon: '📊',
  },
  {
    title: 'Your team spends hours on manual reconciliation',
    description: 'Every month-end, your finance team works overtime to reconcile inventory with accounting. That\'s time they could spend on strategy.',
    icon: '⏰',
  },
  {
    title: 'You can\'t make decisions with stale data',
    description: 'By the time you get your reports, the numbers are already outdated. You\'re making decisions based on last week\'s reality.',
    icon: '📉',
  },
]

export default function ProblemStatement() {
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
            The ERP you have isn't the ERP you need
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            You're not broken, your tools are.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

