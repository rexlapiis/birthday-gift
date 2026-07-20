'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthController } from '@/lib/controllers/authController';
import Footer from '@/components/Footer';

// 10 Surat — masing-masing punya tema sendiri, tinggal diedit lagi biar makin personal
const LETTERS = [
  {
    id: 'letter-1',
    title: 'Be Gentle With Yourself',
    date: '01 / 07',
    preview: 'A gentle reminder that being tired is not the same as giving up.',
    content: `Semoga di hari-hari ketika semuanya terasa terlalu banyak, hidup cukup baik untuk memberimu jeda.

Semoga selalu ada tempat yang bisa membuatmu merasa pulang, orang yang mau mendengarkanmu sampai selesai, dan waktu yang cukup untuk beristirahat tanpa merasa bersalah.

Semoga kamu tidak pernah lupa bahwa menjadi lelah bukan berarti menjadi lemah.

Dan semoga, seberat apa pun harimu nanti, selalu ada alasan kecil yang membuatmu memutuskan untuk mencoba lagi esok pagi.`,
  },
  {
    id: 'letter-2',
    title: 'Delapan Belas Tahun dan Beberapa Hari Yang Terlupakan',
    date: '02 / 10',
    preview: 'Ada ribuan hari yang sudah kamu lewati sebelum sampai di sini. Sebagian mungkin hilang dari ingatan, tapi semuanya diam‑diam membentuk siapa kamu sekarang.',
    content: `Ada ribuan hari yang telah kamu jalani sebelum sampai di sini. Sebagian besar mungkin sudah tidak kamu ingat lagi. Hari ketika kamu kehilangan sesuatu untuk pertama kalinya. Hari ketika kamu tertawa sampai sulit bernapas. Hari ketika kamu merasa dunia terlalu besar untuk dipahami.

Lucunya, hidup tidak dibentuk oleh satu atau dua hari yang besar. Ia dibangun dari hari-hari biasa yang datang diam-diam, lalu menetap lebih lama dari yang kita kira.`,
  },
  {
    id: 'letter-3',
    title: 'Air',
    date: '03 / 10',
    preview: 'Cara singkat',
    content: `Cara merebus air singkat:

Siapkan panci/ketel bersih.

Isi dengan air secukupnya.

Taruh di atas kompor, nyalakan api sedang.

Tunggu sampai muncul gelembung besar dan uap keluar.

Matikan kompor, air siap dipakai.`,
  },
  {
    id: 'letter-4',
    title: 'Dua Puluh Juli',
    date: '04 / 10',
    preview: 'Lebih dari 565 juta detik',
    content: `Ada hari yang datang pelan, tanpa pesta, tanpa sorak, tapi diam‑diam menyimpan gema. Dua Puluh Juli bukan sekadar tanggal; ia adalah jeda di mana waktu seolah menoleh, mengingatkan bahwa perjalananmu sudah sejauh ini.

Di balik angka itu ada ribuan detik yang pernah kamu lalui—tawa yang pecah sampai dada sesak, tangis yang jatuh tanpa bisa ditahan, langkah kecil yang perlahan menjelma jadi cerita besar. Semua hari itu, baik yang kamu ingat maupun yang sudah kabur, berkumpul diam‑diam, lalu mengantarkanmu ke titik ini.

Dua Puluh Juli adalah halaman baru, tapi juga arsip lama. Ia menandai bahwa hidup bukan hanya tentang peristiwa besar, melainkan tentang hari‑hari biasa yang menetap lebih lama dari yang kita kira. Dan di antara semua itu, aku ingin menaruh satu kalimat sederhana: aku senang bisa menyaksikanmu tumbuh, di hari ini, di tanggal ini, di usia ini.`,
  },
  {
    id: 'letter-5',
    title: 'Wajahnya Paling Rupawan',
    date: '05 / 10',
    preview: 'Selalu cantik',
    content: `Ada perempuan yang wajahnya paling rupawan, tapi cantiknya bukan hanya di garis senyum atau sorot mata yang menawan. Cantiknya ada di cara ia menata kata, membuat kalimat sederhana jadi terasa seperti doa, membuat ruang yang biasa jadi terasa istimewa.

Ia berjalan dengan langkah yang tenang, namun setiap jejaknya meninggalkan kesan yang sulit dilupakan. Ada kelembutan yang lahir dari caranya merawat hal kecil, ada keberanian yang tumbuh dari setiap pilihan yang ia ambil, dan ada ketulusan yang membuat dunia seakan berhenti sejenak untuk mendengarkan.
    
Cantiknya bukan sekadar rupa, melainkan harmoni yang menyentuh hati; sebuah keindahan yang tidak bisa diukur oleh mata, hanya bisa dirasakan oleh jiwa yang beruntung berada di dekatnya.`,
  },
];

// State Awal untuk Guestbook (Menggunakan X dan Y pixel agar persisi saat di-drag)
const INITIAL_GUESTBOOK = [
  {
    id: '1',
    author: 'HAPPY BIRTHDAY',
    message: 'semoga yang disemogakan tersemoga amen gbu',
    time: 'Just now',
    x: 30,
    y: 20,
    rotate: -3,
  },
  {
    id: '2',
    author: 'Happy Birthday!',
    message: 'Happy birthday! Thank you for being such a wonderful person. Hope this new chapter of your life is your best one yet',
    time: 'Just now',
    x: 320,
    y: 40,
    rotate: 2,
  },
  {
    id: '3',
    author: '🎂',
    message: 'happy birthdaaay, Widi. you’re a good person and deserve all the love in this world, so im wishing you all the best wisheess. may you surrounded by all the good things and good people. may you always find peace in your heart and may you always be happy. do something you like that can bring happiness towards you yaa =D',
    time: 'Just now',
    x: 620,
    y: 10,
    rotate: -4,
  },
  {
    id: '4',
    author: 'Happiest Birthday!',
    message: 'Yeaaay semoga semua yang kamu impikan terlaksana. Sukses, sehat, dan bahagia selalu. Jugaaa dilancarkan serta dimudahkan dalam segala hal. Aamiin! Wishing you all the best!',
    time: 'Just now',
    x: 930,
    y: 50,
    rotate: 3,
  },
  {
    id: '5',
    author: 'Be happy on your special day!',
    message: 'Happiest birthday, Widi. Thank you for surviving this far. I wish you well in this life. Have a great journey.',
    time: 'Just now',
    x: 1200,
    y: 30,
    rotate: -2,
  },
  {
    id: '6',
    author: 'HAPPY BDAYYY',
    message: 'HAPPY BIRTHDAY DAY YAAAA WISH U ALL THE BEST BEST BEST LAH, SEMOGA KEDEPANNY TERUS HAPPYYY SEDIH DIKIT DIKIT SISANY HAPPPYYYYYY.',
    time: 'Just now',
    x: 80,
    y: 320,
    rotate: 1,
  },
  {
    id: '7',
    author: 'Happy, healthy, wonderful birthday to you, Widi!',
    message: 'A wish for you on your special day, whatever you ask may you receive, whatever you seek may you find, whatever you wish may it be fulfilled on this special day and always.',
    time: 'Just now',
    x: 380,
    y: 300,
    rotate: -1,
  },
  {
    id: '8',
    author: 'To Widi',
    message: 'Selamat ulang tahun kak widi, panjang umur selalu, sehat selalu, rezekinya lancar terus dan bahagiaa selalu, apapun yang di semogakan tercapai, hidup bahagiaaa dan di permudah segala urusannya, Aminnnn',
    time: 'Just now',
    x: 690,
    y: 340,
    rotate: 4,
  },
  {
    id: '9',
    author: 'hbd',
    message: 'happy birthday!! semoga selalu lancar dalam hal apapun, semoga kedepannya selalu lebih baikk.',
    time: 'Just now',
    x: 980,
    y: 310,
    rotate: -3,
  },
  {
    id: '10',
    author: "Widi's Special Day!",
    message: `HIII WIDIII HAPPY BIRTHDAY!!!! 🎂 🎈 Wishing you a year filled with happiness, good health, endless opportunities, and beautiful memories. May all your dreams and goals come true, and i always hope that you always be surrounded by people who love and support you. Don't be hard to yourself and thank you for being born, Widi! Have the happiest birthday ever! 🎂💖`,
    time: 'Just now',
    x: 1280,
    y: 280,
    rotate: 2,
  },
  {
    id: '11',
    author: 'selamat ulang tahun, widi! ',
    message: 'haii cayangku,widi, feel so blessed seeing you this much far. selamat ulang tahun ya! sebelum berdoa, aku mau ucapin terima kasih banyak sudah memilih untuk selalu bertahan, berusaha, dan menjalani kehidupan dengan segala huru hara nya sampai dengan hari ini. aku sangat yakin, menjadi dirimu bukanlah hal yang mudah, banyak hal yang sudah kamu lewati and u did a great job, my baby, widi, im so proud of you. semoga kamu selalu sehat, panjang bahagia, nasimu selalu hangat, mam kamu selalu enyak, semoga dimudahkan segala rezeki nya dalam bentuk kebaikan apapun, dan seluruh baik baik menyertaimu bersama perlindungan tuhan setiap waktu, aamiin. bertahan untuk hari hari berikutnya yaa, sayang, hidup untuk sekali, berkali kali lagi 🌻✨',
    time: 'Just now',
    x: 540,
    y: 600,
    rotate: -2,
  },
];

const STICKY_COLORS = ['bg-[#FEF08A]', 'bg-[#BFDBFE]', 'bg-[#FBCFE8]', 'bg-[#BBF7D0]'];

const LetterCard = ({ letter, index, onSelect }: { letter: typeof LETTERS[0], index: number, onSelect: (letter: typeof LETTERS[0]) => void }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    <motion.div
      layoutId={`letter-card-${letter.id}`}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        opacity: { duration: 0.6, delay: index * 0.05, ease: [0.25, 1, 0.5, 1] },
        y: { duration: 0.6, delay: index * 0.05, ease: [0.25, 1, 0.5, 1] },
        scale: { duration: 0.6, delay: index * 0.05, ease: [0.25, 1, 0.5, 1] },
        layout: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } 
      }}
      whileHover={{ scale: 1.05, y: -5, zIndex: 10, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(letter)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
      }}
      className="group relative bg-white p-6 rounded-2xl border border-black/5 shadow-sm hover:shadow-xl cursor-pointer h-52 flex flex-col justify-between transition-shadow duration-300"
    >
      <div>
        <span className="text-xs font-bold text-red-400 mb-2 block">{letter.date}</span>
        <h3 className="font-semibold text-zinc-900 leading-tight group-hover:text-red-500 transition-colors">{letter.title}</h3>
      </div>
      <p className="text-sm text-zinc-400 font-light line-clamp-3">{letter.preview}</p>
      
      <div className="absolute bottom-6 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

export default function LettersPage() {
  const router = useRouter();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<typeof LETTERS[0] | null>(null);

  const [guestbook, setGuestbook] = useState(INITIAL_GUESTBOOK);
  const [newName, setNewName] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editMessage, setEditMessage] = useState('');

  // 1. Tarik data dari Local Storage pas halaman dimuat
  useEffect(() => {
    setMounted(true);
    const savedData = localStorage.getItem('letters-guestbook');
    if (savedData) {
      setGuestbook(JSON.parse(savedData));
    }
  }, []);

  // 2. Fungsi Wrapper buat nge-update State SEKALIGUS nyimpen ke Local Storage
  const updateGuestbookState = (newData: typeof INITIAL_GUESTBOOK) => {
    setGuestbook(newData);
    localStorage.setItem('letters-guestbook', JSON.stringify(newData));
  };

  const handleLogout = async () => {
    try { await AuthController.logout(); } 
    catch (error) { console.error('Logout failed:', error); } 
    finally { router.push('/login'); }
  };

  // CREATE: Tambah Note Baru
  const handleAddGuestbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newMessage.trim()) return;
    
    const newEntry = {
      id: Date.now().toString(),
      author: newName,
      message: newMessage,
      time: 'Just now',
      x: Math.random() * 400 + 20, // Muncul di kordinat acak
      y: Math.random() * 200 + 20,
      rotate: Math.random() * 10 - 5
    };
    
    updateGuestbookState([newEntry, ...guestbook]);
    setNewName('');
    setNewMessage('');
  };

  // DELETE: Hapus Note Permanen
  const handleDeleteNote = (id: string) => {
    const newData = guestbook.filter((note) => note.id !== id);
    updateGuestbookState(newData);
  };

  // UPDATE: Memulai Edit
  const handleStartEdit = (note: typeof INITIAL_GUESTBOOK[0]) => {
    setEditingId(note.id);
    setEditName(note.author);
    setEditMessage(note.message);
  };

  // UPDATE: Simpan Hasil Edit Permanen
  const handleSaveEdit = (id: string) => {
    const newData = guestbook.map((note) => 
      note.id === id ? { ...note, author: editName, message: editMessage } : note
    );
    updateGuestbookState(newData);
    setEditingId(null);
  };

  // DRAG END: Simpan posisi X dan Y terakhir saat kartu dilepas
  const handleDragEnd = (id: string, offset: { x: number, y: number }) => {
    const newData = guestbook.map((note) => 
      note.id === id ? { ...note, x: note.x + offset.x, y: note.y + offset.y } : note
    );
    updateGuestbookState(newData);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans selection:bg-black selection:text-white overflow-x-hidden">
      
{/* NAVBAR */}
      <nav className="fixed w-full px-10 py-6 flex items-center justify-between top-0 z-40 bg-[#F5F5F7]/80 backdrop-blur-md border-b border-black/5">
        
        <button className="p-2 hover:bg-black/5 rounded-full transition-colors relative z-10">
          <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </button>

        {/* MENU TENGAH - Posisi Absolut Biar Pas Tengah Layar */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-8 items-center">
          <Link href="/home" className="text-sm font-medium tracking-wide text-zinc-400 hover:text-zinc-900 transition-colors">Home</Link>
          <Link href="/letters" className="text-sm font-bold tracking-wide text-zinc-900">Letters</Link>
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

      {/* SECTION 1: INTERACTIVE ENVELOPE & LETTERS */}
      <section className="min-h-screen pt-32 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!isEnvelopeOpened ? (
            <motion.div 
              key="envelope-closed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="flex flex-col items-center justify-center flex-1 w-full h-[70vh]"
            >
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-zinc-900"
              >
                You've got mail.
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-zinc-500 mb-16 text-lg"
              >
                5 letters I never quite had the chance to read out loud.
              </motion.p>
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEnvelopeOpened(true)}
                  className="relative w-72 h-52 bg-white rounded-3xl shadow-xl border border-zinc-100 flex items-center justify-center group overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-50 to-zinc-100 group-hover:from-red-50 group-hover:to-white transition-colors duration-500" />
                  
                  <motion.svg 
                    className="w-24 h-24 text-zinc-300 group-hover:text-red-400 transition-colors duration-500 relative z-10" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </motion.svg>
                  
                  <span className="absolute bottom-5 text-xs font-bold tracking-[0.3em] text-zinc-300 group-hover:text-red-300 transition-colors duration-500">
                    TAP TO OPEN
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div 
              key="letters-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full pb-20 pt-10"
            >
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-zinc-900">P.S. I Love You</h2>
                <p className="text-zinc-500 text-lg">Pick a memory to unfold.</p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {LETTERS.map((letter, index) => (
                  <LetterCard 
                    key={letter.id} 
                    letter={letter} 
                    index={index} 
                    onSelect={setSelectedLetter}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 2: GUESTBOOK (PADLET STYLE) */}
      <section className="w-full bg-[#F5F5F7] text-zinc-900 py-32 px-6 relative border-t border-black/5 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col h-full">
          
          <div className="mb-12 md:flex justify-between items-end">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900">Our Canvas.</h2>
              <p className="text-zinc-500 max-w-md text-lg">
                A little space to leave a mark. Write something, then <b>drag the notes</b> wherever you please!
              </p>
            </div>
            
            <form onSubmit={handleAddGuestbook} className="mt-8 md:mt-0 bg-white/60 backdrop-blur-xl p-5 rounded-3xl border border-black/5 shadow-sm flex flex-col gap-4 w-full md:w-96 relative z-50">
              <input 
                type="text" 
                placeholder="Subject..." 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-transparent border-b border-black/10 px-2 py-2 text-sm focus:outline-none focus:border-red-400 transition-colors font-medium text-zinc-900 placeholder:text-zinc-400"
                required
              />
              <textarea 
                placeholder="A sweet message..." 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="bg-transparent border-b border-black/10 px-2 py-2 text-sm h-20 resize-none focus:outline-none focus:border-red-400 transition-colors text-zinc-900 placeholder:text-zinc-400"
                required
              />
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="bg-zinc-900 text-white font-semibold text-sm py-3 rounded-2xl hover:bg-zinc-800 transition-colors mt-2 shadow-md"
              >
                Pin Message 📌
              </motion.button>
            </form>
          </div>

          <div 
            ref={canvasRef} 
            className="relative h-[600px] w-full mt-4 rounded-3xl border-2 border-dashed border-zinc-200/50"
          >
            {mounted && (
              <AnimatePresence>
                {guestbook.map((entry, i) => {
                  const colorClass = STICKY_COLORS[i % STICKY_COLORS.length];
                  const isEditing = editingId === entry.id;
                  
                  return (
                    <motion.div
                      key={entry.id}
                      drag={!isEditing}
                      dragConstraints={canvasRef}
                      dragElastic={0} 
                      dragMomentum={false} 
                      
                      // Menggunakan nilai x dan y mutlak dari State
                      initial={{ opacity: 0, scale: 0.8, x: entry.x, y: entry.y, rotate: entry.rotate }}
                      animate={{ opacity: 1, scale: 1, x: entry.x, y: entry.y, rotate: entry.rotate }}
                      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                      
                      // Event OnDragEnd buat rekam koordinat persis saat dilepas
                      onDragEnd={(e, info) => handleDragEnd(entry.id, info.offset)}
                      
                      whileHover={!isEditing ? { scale: 1.05, zIndex: 40, cursor: 'grab' } : {}}
                      whileDrag={{ scale: 1.1, zIndex: 50, cursor: 'grabbing', rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      
                      // Base position harus di 0,0 agar x dan y frame motion akurat
                      className={`absolute top-0 left-0 ${colorClass} group text-zinc-900 p-6 w-64 rounded-xl shadow-lg border border-black/5 flex flex-col min-h-[160px]`}
                    >
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-white/40 backdrop-blur-sm shadow-sm rotate-2" />
                      
                      {isEditing ? (
                        <div 
                          className="flex flex-col h-full gap-3 relative z-50"
                          onPointerDownCapture={(e) => e.stopPropagation()}
                        >
                          <input 
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full bg-black/5 border border-black/10 rounded-md px-2 py-1 text-sm font-bold uppercase tracking-wide focus:outline-none focus:bg-white/50"
                            autoFocus
                          />
                          <textarea 
                            value={editMessage}
                            onChange={(e) => setEditMessage(e.target.value)}
                            className="w-full bg-black/5 border border-black/10 rounded-md px-2 py-2 text-sm resize-none focus:outline-none focus:bg-white/50 h-24 font-medium"
                          />
                          <div className="flex justify-end gap-2 mt-auto">
                            <button onClick={() => setEditingId(null)} className="px-3 py-1 bg-black/10 hover:bg-black/20 text-xs font-semibold rounded-lg transition-colors">Cancel</button>
                            <button onClick={() => handleSaveEdit(entry.id)} className="px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold rounded-lg transition-colors">Save</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <button onClick={() => handleStartEdit(entry)} className="p-1.5 bg-white/50 hover:bg-white rounded-full text-zinc-600 hover:text-zinc-900 transition-colors shadow-sm">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                            </button>
                            <button onClick={() => handleDeleteNote(entry.id)} className="p-1.5 bg-white/50 hover:bg-white rounded-full text-zinc-600 hover:text-red-500 transition-colors shadow-sm">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </div>

                          <span className="font-bold text-sm uppercase tracking-wide text-zinc-900 mb-2 block relative z-0">{entry.author}</span>
                          <p className="text-sm font-medium leading-relaxed mb-6 whitespace-pre-wrap relative z-0 flex-1">"{entry.message}"</p>
                          <div className="flex justify-end items-end mt-auto pt-4 opacity-70 border-t border-black/5 relative z-0">
                            <span className="text-[10px] uppercase tracking-widest">{entry.time}</span>
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
          </div>
        </div>
      </section>

      {/* MODAL UNTUK MEMBACA SURAT */}
      <AnimatePresence>
        {selectedLetter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedLetter(null)} 
              className="absolute inset-0 bg-black/20 backdrop-blur-md cursor-pointer" 
            />
            
            <motion.div
              layoutId={`letter-card-${selectedLetter.id}`}
              className="relative w-full max-w-2xl bg-[#FFFDF9] rounded-[2rem] p-10 md:p-16 shadow-2xl z-10 border border-black/5 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply pointer-events-none" />
              
              <div className="relative z-10">
                <span className="text-sm font-bold text-red-400 mb-6 block tracking-widest uppercase">{selectedLetter.date}</span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-zinc-900">{selectedLetter.title}</h2>
                <p className="text-lg md:text-xl text-zinc-700 leading-relaxed font-serif whitespace-pre-wrap">
                  {selectedLetter.content}
                </p>
                
                <div className="mt-16 border-t border-black/10 pt-8 flex justify-between items-center">
                  <p className="font-serif italic text-zinc-500">Yours truly,</p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedLetter(null)}
                    className="px-8 py-3 bg-zinc-900 text-white text-sm font-semibold rounded-full hover:bg-zinc-800 transition-colors shadow-md"
                  >
                    Fold Letter
                  </motion.button>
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