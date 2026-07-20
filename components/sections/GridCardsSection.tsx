'use client'

import { motion } from 'framer-motion'

interface Card {
  emoji: string
  title: string
  desc: string
}

interface GridCardsSectionProps {
  title: string
  cards: Card[]
}

export function GridCardsSection({ title, cards }: GridCardsSectionProps) {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-6 bg-gradient-to-br from-purple-100 to-pink-100">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          {title}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/50 cursor-pointer"
            >
              <div className="text-6xl mb-4">{item.emoji}</div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
