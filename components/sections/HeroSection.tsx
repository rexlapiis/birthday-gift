'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { FloatingParticles } from '../ui/FloatingParticles'

interface HeroSectionProps {
  title: string
  subtitle: string
}

export function HeroSection({ title, subtitle }: HeroSectionProps) {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-20">
      <motion.div style={{ opacity, scale }} className="text-center z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600 mb-8">{subtitle}</p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-4xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>

      <FloatingParticles count={15} />
    </section>
  )
}
