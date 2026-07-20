'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthController } from '@/lib/controllers/authController';
import Footer from '@/components/Footer';

const memories = [
  {
    id: '1',
    title: 'Katanya Lapar',
    subtitle: 'Satu jam kemudian, makannnya masih tersisa setengah',
    img: '/memori-file1.jpg',
    desc: 'Ada dua kemungkinan ketika melihatmu makan. Pertama, makanannya benar-benar enak. Kedua, kamu memang sedang menjadi dirimu sendiri. Entah bagaimana, kamu selalu berhasil membuat satu piring bertahan lebih lama daripada yang seharusnya. Kadang sambil bercerita, kadang sambil melihat sekitar, dan kadang hanya karena kamu merasa tidak perlu terburu-buru. Lucunya, aku rasa itulah dirimu. Tidak selalu berjalan secepat orang lain, tapi selalu menikmati hal-hal kecil dengan caramu sendiri. Dan kalau ada satu hal yang tidak akan mengejutkanku sepuluh tahun dari sekarang, mungkin itu adalah melihatmu berkata, "sebentar lagi habis," sambil menyisakan setengah piring di depanmuu.'
  },
  {
    id: '2',
    title: 'Kakak, adek cantik ga?',
    subtitle: 'Pertanyaan yang jawabannya sepertinya sudah diketahui, tapi entah kenapa tetap ingin ditanyakan.',
    img: '/memori-file2.png',
    desc:  'Ada beberapa hal di dunia ini yang sepertinya tidak akan pernah berubah; matahari terbit dari timur, hujan turun dari langit, dan kamu akan bertanya: "Kakak, adek cantik gak?" Lucunya, aku rasa kamu sudah tahu jawabannya. Tapi mungkin, pertanyaan itu tidak pernah benar-benar tentang cantik atau tidak. Mungkin itu tentang ingin diyakinkan. Tentang ingin diingatkan bahwa kamu dicintai, dilihat, dan dianggap berharga. Dan kalau suatu hari nanti kamu kembali menanyakan hal yang sama, semoga jawabannya masih tetap seperti hari ini: "Iya, selalu cantik sayangku."'
  },
  {
    id: '3',
    title: 'Adekkk pucing banget kakak',
    subtitle: 'Belum ada penelitian yang berhasil menemukan penyebab pastinya',
    img: '/memori-file3.jpeg',
    desc: `Sampai hari ini, teori-teori yang ada meliputi:
"Kurang tidur."
"Kebanyakan mikir."
"Terlalu banyak cerita."
"Belum makan."
"Habis makan."
"Cuaca."
"Jadwal yang terlalu padat."
"Dan, tentu saja, menjadi dirimu sendiri."

Terlepas dari penyebabnya, satu hal yang pasti: kamu selalu berhasil melewati hari-hari itu. Dan mungkin, itu yang paling penting.`
  },
  {
    id: '4',
    title: 'Semoga Kamu Panjang Umur',
    subtitle: 'Dalam tahun, dalam kebahagiaan, dan dalam hal-hal baik yang akan datang kepadamu.',
    img: '/memori-file4.jpg',
    desc: 'Aku harap kamu panjang umur. Bukan hanya dalam hitungan tahun, tapi juga dalam kebahagiaan, dalam ketenangan, dan dalam hal-hal baik yang akan datang kepadamu. Aku harap kamu hidup cukup lama untuk melihat semua mimpi yang hari ini masih terdengar mustahil. Cukup lama untuk bertemu versi terbaik dari dirimu sendiri. Cukup lama untuk menyadari bahwa segala hal yang pernah membuatmu menangis tidak selamanya tinggal. Semoga usiamu panjang, mimpimu menemukan jalannya, dan hatimu selalu memiliki tempat untuk pulang.'
  },
  {
    id: '5',
    title: 'Delapan Belas Tahun Lamanya',
    subtitle: 'Ada ribuan hari, jutaan detik, dan tak terhitung banyaknya cerita',
    img: '/memori-file5.jpg',
    desc: 'Delapan belas tahun lalu, kamu lahir sebagai seseorang yang belum mengetahui seperti apa hidup akan membawamu. Hari ini, setelah ribuan hari, banyak tawa, air mata, dan pelajaran yang datang silih berganti, kamu masih berdiri di sini. Mungkin ada banyak hal yang berubah selama perjalanan itu. Tapi satu hal yang pasti: dunia telah mengenalmu selama delapan belas tahun, dan menurutku, itu adalah sesuatu yang layak untuk dirayakan.'
  },
];

// Data untuk Grid, 18 Foto
const gridPhotos = [
  { id: 'g1', title: 'Digital Camera Snaps', img: '/dump1.jpg' },
  { id: 'g2', title: 'Nungguin di FEB', img: '/dump2.jpg' },
  { id: 'g3', title: 'April 2026', img: '/dump3.jpeg' },
  { id: 'g4', title: 'Coldplay on Loop', img: '/dump4.jpeg' },
  { id: 'g5', title: 'Random Momen', img: '/dump5.jpg' },
  { id: 'g6', title: 'Late Night Python', img: '/dump6.jpg' },
  { id: 'g7', title: 'Bon Iver Vibes', img: '/dump7.jpg' },
  { id: 'g8', title: 'Hozier Background', img: '/dump8.jpg' },
  { id: 'g9', title: 'Campus Stroll', img: '/dump9.jpg' },
  { id: 'g10', title: 'Fresh Flowers', img: '/dump10.jpg' },
  { id: 'g11', title: 'Coffee Run', img: '/dump11.jpg' },
  { id: 'g12', title: 'Dinner Date', img: '/dump12.jpg' },
  { id: 'g13', title: 'Telkom Uni', img: '/dump13.jpg' },
  { id: 'g14', title: 'Silly Faces', img: '/dump14.jpg' },
  { id: 'g15', title: 'Polaroid', img: '/dump15.jpg' },
  { id: 'g16', title: 'Late Night', img: '/dump16.jpg' },
  { id: 'g17', title: 'Just Us', img: '/dump17.jpg' },
  { id: 'g18', title: 'Next Chapter', img: '/dump18.jpg' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const ROW_LENGTH = gridPhotos.length;

const rotateArray = (arr: typeof gridPhotos, shift: number) => {
  const s = ((shift % arr.length) + arr.length) % arr.length;
  return [...arr.slice(s), ...arr.slice(0, s)];
};

const row1Photos = [...gridPhotos, ...gridPhotos, ...gridPhotos];
const row2Base = rotateArray(gridPhotos, 6);
const row2Photos = [...row2Base, ...row2Base, ...row2Base];
const row3Base = rotateArray(gridPhotos, 12);
const row3Photos = [...row3Base, ...row3Base, ...row3Base];

const SHIFT_AMOUNT = 600;

export default function HomePage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dumpScroll, setDumpScroll] = useState(0);
  const [isWrapping, setIsWrapping] = useState(false);
  const [cycleWidth, setCycleWidth] = useState(0);
  const rowTrackRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const selectedMemory = memories.find((m) => m.id === selectedId);

  useEffect(() => {
    const measure = () => {
      const track = rowTrackRef.current;
      if (track && track.children.length > ROW_LENGTH) {
        const first = track.children[0] as HTMLElement;
        const afterOneCycle = track.children[ROW_LENGTH] as HTMLElement;
        setCycleWidth(afterOneCycle.offsetLeft - first.offsetLeft);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const handleLogout = async () => {
    try {
      await AuthController.logout();
    } catch (error) {
      console.error('Gagal logout:', error);
    } finally {
      router.push('/login');
    }
  };

  const handleScrollLeft = () => {
    setDumpScroll((prev) => {
      const next = prev + SHIFT_AMOUNT;
      if (cycleWidth && next > 0) {
        setIsWrapping(true);
        requestAnimationFrame(() => setIsWrapping(false));
        return next - cycleWidth;
      }
      return next;
    });
  };

  const handleScrollRight = () => {
    setDumpScroll((prev) => {
      const next = prev - SHIFT_AMOUNT;
      if (cycleWidth && next < -cycleWidth) {
        setIsWrapping(true);
        requestAnimationFrame(() => setIsWrapping(false));
        return next + cycleWidth;
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-black selection:text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed w-full px-10 py-6 flex items-center justify-between top-0 z-40 bg-[#F5F5F7]/80 backdrop-blur-md border-b border-black/5">
        <button className="p-2 hover:bg-black/5 rounded-full transition-colors relative z-10">
          <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </button>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-8 items-center">
          <Link href="/home" className="text-sm font-bold tracking-wide text-zinc-900">Home</Link>
          <Link href="/letters" className="text-sm font-medium tracking-wide text-zinc-400 hover:text-zinc-900 transition-colors">Letters</Link>
          <Link href="/wish" className="text-sm font-medium tracking-wide text-zinc-400 hover:text-zinc-900 transition-colors">Wish</Link>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-zinc-300 overflow-hidden shadow-sm">
              <img src="/icon.jpeg" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <span className="text-sm font-medium">Adekkk</span>
          </div>
          <button onClick={handleLogout} className="text-xs font-semibold px-4 py-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors">Log Out</button>
        </div>
      </nav>

{/* SECTION 1: HERO / SAMBUTAN */}
      <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 relative">
        {/* PERUBAHAN 1: Kontainer dilebarkan jadi max-w-6xl */}
        <div className="max-w-6xl mx-auto text-center w-full">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="text-6xl md:text-8xl font-bold tracking-tighter text-zinc-900 mb-6"
          >
            Selamat Bertambah Umur untuk yang Terkasih
          </motion.h1>

          {/* PERUBAHAN 2: Ukuran teks disesuaikan dan max-w dilebarkan jadi max-w-5xl */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="text-lg md:text-xl text-zinc-500 font-light max-w-5xl mx-auto leading-relaxed mb-12"
          >
            Selamat bertambah umur untuk yang terkasih, yang hadirnya seperti matahari pagi—tak pernah meminta perhatian, tapi selalu memberi cahaya. Kau adalah musim semi yang menetap di hati, menumbuhkan bunga‑bunga kecil dari setiap senyum, menenangkan badai dengan kelembutan yang tak bisa dijelaskan oleh kata. Hari ini bukan sekadar angka yang bertambah, melainkan sebuah perjalanan baru di dalam semesta kecilmu. Waktu adalah sungai, dan kau adalah alirannya; setiap tahun menambah riak, menambah cerita, menambah keindahan yang membuat hidup terasa lebih penuh. Aku ingin kau tahu: bertambah umur bukan berarti sekadar bertambah usia, melainkan bertambah makna. Kau adalah puisi yang ditulis semesta, bait demi bait yang semakin indah dibaca, semakin dalam dirasa. Dan di hari ini, aku merayakan bukan hanya ulang tahunmu, tapi juga keberadaanmu—cahaya yang membuat dunia berhenti sejenak untuk bersyukur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="flex flex-wrap items-center justify-center gap-4 mb-20"
          >
            <div className="px-6 py-4 bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-black/5 flex flex-col items-center min-w-[140px]">
              <span className="text-sm text-zinc-400 mb-1">Subject</span>
              <span className="font-semibold text-zinc-800">Adek sudah legal</span>
            </div>
            <div className="px-6 py-4 bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-black/5 flex flex-col items-center min-w-[140px]">
              <span className="text-sm text-zinc-400 mb-1">Edition</span>
              <span className="font-semibold text-zinc-800">18</span>
            </div>
            <div className="px-6 py-4 bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-black/5 flex flex-col items-center min-w-[140px]">
              <span className="text-sm text-zinc-400 mb-1">Rarity</span>
              <span className="font-semibold text-zinc-800">1 of 1</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-zinc-400"
        >
          <span className="text-sm font-medium tracking-widest uppercase">Scroll Down</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* SECTION 2: GALERI MEMORI (KARTU HOVER) */}
      <main className="w-full max-w-7xl mx-auto px-10 py-24 flex flex-col justify-center relative">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">An Archive of You.</h2>
          <p className="text-zinc-500 mt-2">Five chapters. Countless memories. One unforgettable person.</p>
        </div>

        <motion.div
          className="relative w-full h-[65vh] flex gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={containerVariants}
        >
          {memories.map((mem, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;

            return (
              <motion.div
                key={mem.id}
                layoutId={`card-container-${mem.id}`}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{
                  opacity: { duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] },
                  y: { duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] },
                  flex: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
                  layout: { duration: 0.5, ease: [0.25, 1, 0.5, 1] }
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedId(mem.id)}
                className="relative min-w-0 rounded-3xl overflow-hidden cursor-pointer bg-gray-200 shadow-sm"
                animate={{
                  flex: !isAnyHovered ? 1 : isHovered ? 2.5 : 0.7,
                }}
              >
                <motion.img
                  layoutId={`card-image-${mem.id}`}
                  src={mem.img}
                  alt={mem.title}
                  className="absolute inset-0 w-full h-full object-cover origin-center"
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                    filter: !isAnyHovered || isHovered ? 'brightness(1)' : 'brightness(0.5)'
                  }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col justify-end p-6">
                  <motion.h2 layoutId={`card-title-${mem.id}`} className="text-white font-semibold text-xl drop-shadow-md whitespace-nowrap">
                    {mem.title}
                  </motion.h2>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </main>

      {/* SECTION 3: PHOTO DUMP (INFINITE LOOP) */}
      <section className="w-full pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">Photo Dump.</h2>
            <p className="text-zinc-500 mt-2">If memories had a shape, perhaps they would look something like this.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleScrollLeft}
              className="p-3 rounded-full bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300 transition-all shadow-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleScrollRight}
              className="p-3 rounded-full bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300 transition-all shadow-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative w-full py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            animate={{ x: dumpScroll }}
            transition={isWrapping ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 25 }}
            className="w-full flex flex-col gap-3 md:gap-4"
          >
            <div ref={rowTrackRef} className="flex justify-center gap-3 md:gap-4 w-max mx-auto -translate-x-12 md:-translate-x-24">
              {row1Photos.map((photo, index) => (
                <motion.div
                  key={`r1-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "100px" }}
                  transition={{ delay: (index % ROW_LENGTH) * 0.05, duration: 0.5 }}
                  whileHover={{ scale: 1.05, zIndex: 10, boxShadow: "0px 10px 30px rgba(0,0,0,0.15)" }}
                  className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-3xl overflow-hidden bg-zinc-200 cursor-pointer shadow-sm group shrink-0"
                >
                  <img
                    src={photo.img}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center gap-3 md:gap-4 w-max mx-auto translate-x-10 md:translate-x-20">
              {row2Photos.map((photo, index) => (
                <motion.div
                  key={`r2-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "100px" }}
                  transition={{ delay: (index % ROW_LENGTH) * 0.05, duration: 0.5 }}
                  whileHover={{ scale: 1.05, zIndex: 10, boxShadow: "0px 10px 30px rgba(0,0,0,0.15)" }}
                  className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-3xl overflow-hidden bg-zinc-200 cursor-pointer shadow-sm group shrink-0"
                >
                  <img
                    src={photo.img}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center gap-3 md:gap-4 w-max mx-auto -translate-x-8 md:-translate-x-32">
              {row3Photos.map((photo, index) => (
                <motion.div
                  key={`r3-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "100px" }}
                  transition={{ delay: (index % ROW_LENGTH) * 0.05, duration: 0.5 }}
                  whileHover={{ scale: 1.05, zIndex: 10, boxShadow: "0px 10px 30px rgba(0,0,0,0.15)" }}
                  className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-3xl overflow-hidden bg-zinc-200 cursor-pointer shadow-sm group shrink-0"
                >
                  <img
                    src={photo.img}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 
        ========================================================
        MODAL FULL SCREEN: PERUBAHAN MENJADI MEMORY DIARY FORMAT 
        ========================================================
      */}
      <AnimatePresence>
        {selectedId && selectedMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-none">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => {
                setSelectedId(null);
                setHoveredIndex(null);
              }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer pointer-events-auto"
            />

            <motion.div
              layoutId={`card-container-${selectedMemory.id}`}
              className="relative w-full max-w-4xl h-auto md:h-[32rem] z-10 rounded-[2rem] overflow-hidden shadow-2xl bg-white flex flex-col md:flex-row pointer-events-auto"
            >
              {/* Bagian Kiri: Gambar Tetap Tersambung Animasi Layout */}
              <div className="w-full md:w-1/2 h-64 md:h-full relative bg-zinc-100">
                <motion.img
                  layoutId={`card-image-${selectedMemory.id}`}
                  src={selectedMemory.img}
                  alt={selectedMemory.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Bagian Kanan: Konten Cerita (Editorial Look) - DIUBAH JADI BISA SCROLL */}
              <div className="w-full md:w-1/2 h-64 md:h-full p-8 md:p-12 flex flex-col justify-center relative bg-white overflow-hidden">

                {/* Tombol X (Close) - tetap fixed di pojok, di luar area scroll */}
                <button
                  onClick={() => {
                    setSelectedId(null);
                    setHoveredIndex(null);
                  }}
                  className="absolute top-6 right-6 p-2 bg-zinc-100 hover:bg-zinc-200 rounded-full text-zinc-500 transition-colors z-10"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                {/* Wrapper baru: ini yang jadi area scroll-nya */}
                <div className="w-full h-full overflow-y-auto pr-2 pt-10 pb-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-zinc-200 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent flex flex-col justify-start">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 block mb-2">
                    Memory File · {selectedMemory.id}
                  </span>

                  <motion.h1
                    layoutId={`card-title-${selectedMemory.id}`}
                    className="text-3xl md:text-4xl font-serif text-zinc-900 mb-2"
                  >
                    {selectedMemory.title}
                  </motion.h1>

                  <h3 className="text-sm md:text-base text-zinc-500 font-light mb-6">
                    {selectedMemory.subtitle}
                  </h3>

                  <div className="w-12 h-[1px] bg-zinc-200 mb-6 shrink-0" />

                  <p className="text-zinc-600 leading-relaxed text-sm md:text-base font-light whitespace-pre-wrap">
                    {selectedMemory.desc}
                  </p>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}