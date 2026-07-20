'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="w-full bg-[#F5F5F7] border-t border-black/5 pt-16 pb-8 px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-bold text-zinc-900 tracking-tight mb-2">Dikhususkan Untuk My Kekasih Cintaku Duniaku.</h3>
          <p className="text-zinc-500 font-light max-w-md mx-auto">
            Arsip paling bagus yang dibuat penuh cinta dan kasih sayang.
          </p>
        </motion.div>

        <div className="flex gap-6 mb-12">
          <a href="/home" className="text-sm font-medium text-zinc-400 hover:text-zinc-900 transition-colors">Home</a>
          <a href="/letters" className="text-sm font-medium text-zinc-400 hover:text-zinc-900 transition-colors">Letters</a>
        </div>

        <div className="w-full border-t border-black/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-400">
          <p>&copy; 2026 Ian. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Handcrafted with <span className="text-red-500 animate-pulse">❤</span>
          </p>
        </div>
      </div>
    </footer>
  );
}