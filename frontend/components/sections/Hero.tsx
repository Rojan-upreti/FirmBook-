'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Trusted by 200+ B2B distributors
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your inventory and accounting,{' '}
              <span className="text-primary-600">always in sync.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl">
              Real-time ERP built for B2B distributors who can't afford to wait for month-end reports.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="px-8 py-4 bg-gray-900 text-white rounded-lg font-medium text-lg hover:bg-gray-800 transition-colors"
              >
                See it in action
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-300 rounded-lg font-medium text-lg hover:border-gray-400 transition-colors"
              >
                View case study
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column - Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="ml-4 text-sm font-medium text-gray-700">FirmBook Dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-600 font-medium">● Live</span>
                </div>
              </div>

              {/* Real-time Sync Visualization */}
              <div className="space-y-4">
                {/* Inventory Section */}
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">Inventory</span>
                    <span className="text-xs text-gray-600">Updated 2s ago</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">$2,847,392</div>
                  <div className="text-xs text-gray-600 mt-1">1,234 SKUs across 3 warehouses</div>
                </div>

                {/* Sync Indicator */}
                <div className="flex items-center justify-center py-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full"
                  ></motion.div>
                  <span className="ml-3 text-sm text-gray-600">Syncing to accounting...</span>
                </div>

                {/* Accounting Section */}
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">Accounting</span>
                    <span className="text-xs text-gray-600">Synced</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">$2,847,392</div>
                  <div className="text-xs text-gray-600 mt-1">COGS updated in real-time</div>
                </div>

                {/* Recent Activity */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-xs font-semibold text-gray-700 mb-2">Recent Activity</div>
                  <div className="space-y-2">
                    {[
                      { action: 'Order #1234 processed', time: 'Just now', type: 'order' },
                      { action: 'Inventory adjusted', time: '30s ago', type: 'inventory' },
                      { action: 'COGS updated', time: '1m ago', type: 'accounting' },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="text-gray-700">{item.action}</span>
                        <span className="text-gray-500">{item.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

