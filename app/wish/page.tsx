'use client';

import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useMotionValue,
  useTransform,
  useMotionValueEvent,
  useInView,
} from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthController } from '@/lib/controllers/authController';

// --- DATA & CONFIGURATIONS ---

const PARTICLES = Array.from({ length: 40 }).map((_, i) => ({
  id: i,
  left: `${(i * 17) % 100}%`,
  top: `${(i * 23) % 100}%`,
  duration: 3 + (i % 4),
  delay: (i % 5) * 0.5,
  size: i % 3 === 0 ? 2 : 1,
}));

const BURST_PARTICLES = Array.from({ length: 30 }).map((_, i) => {
  const angle = (i / 30) * Math.PI * 2 + (i % 3) * 0.4;
  const distance = 80 + (i % 5) * 34;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 70,
    size: i % 4 === 0 ? 3 : 1.5,
    delay: (i % 6) * 0.03,
  };
});

// Data 5 Harapan (Wishes) untuk diisi
const WISHES_DATA = [
  {
    id: 1,
    category: "Wish 01 — Peace of Mind",
    headline: "Even on the loudest days, I hope your mind remains a quiet sanctuary.",
    sub: "For all the late night thoughts."
  },
  {
    id: 2,
    category: "Wish 02 — Strength",
    headline: "I hope you always remember how capable you are, especially when you doubt yourself.",
    sub: "You're stronger than you think."
  },
  {
    id: 3,
    category: "Wish 03 — Laughter",
    headline: "May you never run out of reasons to smile at the smallest, most random things.",
    sub: "Your laugh is my favorite sound."
  },
  {
    id: 4,
    category: "Wish 04 — Presence",
    headline: "I hope you learn to be gentle with yourself and take things one step at a time.",
    sub: "There is no rush."
  },
  {
    id: 5,
    category: "Wish 05 — The Universe",
    headline: "Whenever you look up, I hope you know the universe is always rooting for you.",
    sub: "And so am I."
  }
];

const WISH_STORAGE_KEY = 'birthday_wish_text';

function playChime() {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const startTime = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.8);
      osc.start(startTime);
      osc.stop(startTime + 0.8);
    });
  } catch {}
}

// --- COMPONENT KARTU ZIG-ZAG ---

function WishCard({ data, index }: { data: typeof WISHES_DATA[0], index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  
  // Penentu posisi zig-zag: Genap di kiri, Ganjil di kanan
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: 'blur(5px)' }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full max-w-[28rem] bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm flex flex-col justify-between shadow-xl ${
        isEven ? 'self-start' : 'self-end'
      }`}
    >
      <span className="text-zinc-500 uppercase tracking-[0.2em] text-[9px] font-bold mb-4 block">
        {data.category}
      </span>
      <h2 className="text-xl md:text-2xl font-serif text-zinc-100 leading-relaxed mb-6">
        "{data.headline}"
      </h2>
      <span className="text-zinc-400 text-xs font-light italic">
        — {data.sub}
      </span>
    </motion.div>
  );
}

// --- MAIN PAGE ---

export default function WishPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [isWished, setIsWished] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  
  const [wishText, setWishText] = useState('');
  const [savedWish, setSavedWish] = useState<string | null>(null);
  const [wishSaved, setWishSaved] = useState(false);

  const milestonesHit = useRef<Set<number>>(new Set());
  const [holdMessage, setHoldMessage] = useState('Press and hold the center');

  const progress = useMotionValue(0);

  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = useTransform(progress, [0, 100], [circumference, 0]);

  const orbGlow = useTransform(
    progress,
    [0, 100],
    ['0px 0px 20px 2px rgba(255,255,255,0.2)', '0px 0px 80px 20px rgba(255,255,255,0.8)']
  );
  const textBlur = useTransform(progress, [0, 100], ['blur(0px)', 'blur(8px)']);
  const textOpacity = useTransform(progress, [0, 100], [1, 0]);
  const bgDimmer = useTransform(progress, [0, 100], ['rgba(9, 9, 11, 0)', 'rgba(9, 9, 11, 0.8)']);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(WISH_STORAGE_KEY);
    if (stored) setSavedWish(stored);
  }, []);

  useMotionValueEvent(progress, 'change', (latest) => {
    [25, 50, 75].forEach((m) => {
      if (latest >= m && !milestonesHit.current.has(m)) {
        milestonesHit.current.add(m);
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(10);
        }
      }
    });

    if (latest < 33) setHoldMessage('Keep holding...');
    else if (latest < 66) setHoldMessage('Almost there...');
    else setHoldMessage('Just a moment more...');
  });

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || isWished) return;
    setIsHolding(true);

    animate(progress, 100, {
      duration: 3,
      ease: 'linear',
      onComplete: () => {
        setIsHolding(false);
        setIsWished(true);
        playChime();
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate([15, 30, 15]);
        }
      },
    });
  };

  const handlePointerUp = () => {
    if (isWished) return;
    setIsHolding(false);
    milestonesHit.current.clear();
    setHoldMessage('Press and hold the center');

    animate(progress, 0, {
      duration: 0.5,
      ease: 'easeOut',
    });
  };

  const handleSaveWish = () => {
    if (!wishText.trim()) return;
    localStorage.setItem(WISH_STORAGE_KEY, wishText.trim());
    setSavedWish(wishText.trim());
    setWishSaved(true);
  };

  const handleLogout = async () => {
    try { await AuthController.logout(); } 
    catch (error) { console.error('Logout failed:', error); } 
    finally { router.push('/login'); }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden relative bg-[#09090B] text-zinc-300 font-sans selection:bg-white selection:text-black">
      
      {/* NAVBAR */}
      <nav className="fixed w-full px-6 md:px-10 py-6 flex items-center justify-between top-0 z-50 bg-[#09090B]/50 backdrop-blur-md border-b border-white/5 pointer-events-auto">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative z-10 hidden md:block">
          <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-6 md:gap-8 items-center">
          <Link href="/home" className="text-xs md:text-sm font-medium tracking-wide text-zinc-500 hover:text-zinc-200 transition-colors">Home</Link>
          <Link href="/letters" className="text-xs md:text-sm font-medium tracking-wide text-zinc-500 hover:text-zinc-200 transition-colors">Letters</Link>
          <Link href="/wish" className="text-xs md:text-sm font-bold tracking-wide text-zinc-100 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Wish</Link>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="hidden md:flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-zinc-800 overflow-hidden shadow-sm border border-white/10">
              <img src="/icon.jpeg" alt="Profile" className="w-full h-full object-cover opacity-80" />
            </div>
            <span className="text-sm font-medium text-zinc-300">Adekkk</span>
          </div>
          <button onClick={handleLogout} className="text-[10px] md:text-xs font-semibold px-4 py-2 bg-white/5 text-white rounded-full hover:bg-white/10 transition-colors border border-white/10">Log Out</button>
        </div>
      </nav>

      {mounted && (
        <>
          {/* SECTION 1: THE WISH INTERACTION */}
          <main
            className="relative min-h-screen flex flex-col items-center justify-center cursor-pointer select-none"
            style={{ touchAction: 'pan-y' }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {!isWished && (
              <div className="absolute inset-0 pointer-events-none z-0">
                {PARTICLES.map((p) => (
                  <motion.div
                    key={p.id}
                    className="absolute bg-white rounded-full"
                    style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                    animate={{ y: [0, -40, 0], opacity: [0.1, 0.8, 0.1] }}
                    transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
                  />
                ))}
              </div>
            )}

            <motion.div className="absolute inset-0 pointer-events-none z-0" style={{ backgroundColor: bgDimmer }} />

            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
              <AnimatePresence mode="wait">
                {!isWished ? (
                  <motion.div
                    key="interaction-mode"
                    className="relative flex flex-col items-center justify-center w-full h-full"
                    exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)', transition: { duration: 0.8 } }}
                  >
                    <motion.div
                      style={{ opacity: textOpacity, filter: textBlur }}
                      className="absolute top-[30%] flex flex-col items-center"
                    >
                      <motion.h1
                        animate={{ opacity: isHolding ? 1 : [0.5, 1, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-sm font-medium tracking-[0.5em] uppercase text-zinc-300 mb-3 text-center"
                      >
                        Make a wish
                      </motion.h1>
                      <p className="text-xs font-light text-zinc-600 tracking-widest uppercase">
                        {holdMessage}
                      </p>
                    </motion.div>

                    <div className="relative flex items-center justify-center mt-16">
                      <svg className="absolute w-40 h-40 -rotate-90" viewBox="0 0 140 140">
                        <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                        <motion.circle
                          cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.8)"
                          strokeWidth="2" strokeLinecap="round" strokeDasharray={circumference} style={{ strokeDashoffset }}
                        />
                      </svg>

                      <motion.div
                        animate={isHolding ? { x: [0, -1.5, 1.5, -1, 1, 0], y: [0, 1, -1.5, 1.5, -1, 0] } : { x: 0, y: 0 }}
                        transition={isHolding ? { duration: 0.25, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
                        className="absolute z-10"
                      >
                        <motion.div
                          animate={!isHolding ? { scale: [1, 1.2, 1] } : { scale: 1.5 }}
                          transition={!isHolding ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.5 }}
                          className="w-3 h-3 rounded-full bg-white"
                          style={{ boxShadow: orbGlow }}
                        />
                      </motion.div>

                      <AnimatePresence>
                        {isHolding && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0.5 }}
                            animate={{ scale: 3, opacity: 0 }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="absolute w-12 h-12 border border-white/30 rounded-full"
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="wished-mode"
                    className="flex flex-col items-center justify-center z-20 px-6 text-center w-full h-full pointer-events-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                    <motion.div
                      initial={{ scale: 0, opacity: 1 }}
                      animate={{ scale: 20, opacity: 0 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="absolute w-4 h-4 bg-white rounded-full blur-md pointer-events-none"
                    />

                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      {BURST_PARTICLES.map((p) => (
                        <motion.div
                          key={p.id}
                          className="absolute bg-white rounded-full"
                          style={{ width: p.size, height: p.size }}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                          animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.3 }}
                          transition={{ duration: 1.8, delay: p.delay, ease: 'easeOut' }}
                        />
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 2, delay: 0.8 }}
                      className="relative z-10 flex flex-col items-center pointer-events-auto w-full max-w-sm"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: '40px' }}
                        transition={{ duration: 1, delay: 1.5 }}
                        className="w-[1px] bg-gradient-to-b from-transparent via-white/50 to-white/10 mb-8 pointer-events-none"
                      />

                      <h2 className="text-2xl md:text-4xl font-serif italic text-white mb-8 tracking-wide leading-relaxed drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        The universe is listening.
                      </h2>

                      <p className="text-zinc-400 font-light tracking-[0.2em] text-[10px] md:text-xs uppercase max-w-md leading-loose mb-10">
                        Whatever it is you just wished for, <br />
                        I hope it finds its way to you.
                      </p>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.5, duration: 1 }}
                        className="flex flex-col items-center gap-3 w-full px-4"
                      >
                        {savedWish && !wishSaved && (
                          <p className="text-[10px] text-zinc-500 tracking-widest uppercase mb-1">
                            Last time, you wished for something...
                          </p>
                        )}
                        {!wishSaved ? (
                          <>
                            <textarea
                              value={wishText}
                              onChange={(e) => setWishText(e.target.value)}
                              placeholder="Type your wish, just for you to remember..."
                              rows={2}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-white/30 resize-none backdrop-blur-sm"
                            />
                            <button
                              onClick={handleSaveWish}
                              className="text-[10px] uppercase tracking-widest px-5 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/10"
                            >
                              Keep it
                            </button>
                          </>
                        ) : (
                          <p className="text-xs text-zinc-400 italic text-center">&ldquo;{wishText}&rdquo;</p>
                        )}
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 1, 0.4, 1] }}
                      transition={{ delay: 3.5, duration: 2, times: [0, 0.2, 0.5, 0.75, 1], repeat: Infinity, repeatDelay: 1 }}
                      className="absolute bottom-10 flex flex-col items-center gap-2 pointer-events-none"
                    >
                      <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-600">scroll down</span>
                      <svg className="w-4 h-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </main>

          {/* SECTION 2: THE WISHES (ZIG-ZAG LAYOUT) */}
          <section className="relative z-10 w-full max-w-4xl mx-auto px-6 py-24 flex flex-col gap-12 pb-40">
            {WISHES_DATA.map((data, index) => (
              <WishCard key={data.id} data={data} index={index} />
            ))}
          </section>
        </>
      )}
    </div>
  );
}