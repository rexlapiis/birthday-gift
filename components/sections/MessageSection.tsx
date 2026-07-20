'use client'

import { motion } from 'framer-motion'

interface MessageSectionProps {
  title: string
  message: string
  iconEmoji?: string
}

export function MessageSection({ title, message, iconEmoji = '🖼️' }: MessageSectionProps) {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">{message}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl p-8 shadow-2xl backdrop-blur-xl border border-white/50">
            <div className="aspect-square bg-gradient-to-br from-pink-300 to-purple-300 rounded-2xl flex items-center justify-center text-6xl">
              {iconEmoji}
            </div>
            <p className="text-center text-sm text-gray-600 mt-4">
              Replace emoji with image or icon
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
