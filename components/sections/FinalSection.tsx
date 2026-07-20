'use client'

import { motion } from 'framer-motion'

interface FinalSectionProps {
  title: string
  message: string
  mainEmoji?: string
  animatedEmojis?: string[]
}

export function FinalSection({
  title,
  message,
  mainEmoji = '⭐',
  animatedEmojis = ['✨', '💫', '🌟', '⚡', '🔮', '💎'],
}: FinalSectionProps) {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-6xl font-bold mb-8 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
          {title}
        </h2>
        <p className="text-2xl text-gray-700 mb-12 leading-relaxed">{message}</p>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="inline-block text-8xl mb-8"
        >
          {mainEmoji}
        </motion.div>

        <div className="flex justify-center gap-4 flex-wrap">
          {animatedEmojis.map((emoji, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-5xl"
            >
              {emoji}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
