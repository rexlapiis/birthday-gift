'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const ASCII_CHARS = ' .:-=+*#%@';

export default function AsciiHover({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = src;
    
    img.onload = () => {
      // 1. Sesuaikan ukuran canvas internal dengan ukuran asli foto
      canvas.width = img.width;
      canvas.height = img.height;
      
      // 2. Tentukan berapa banyak kolom karakter (Resolusi ASCII)
      const cols = 150; 
      const rows = Math.floor(cols * (img.height / img.width));
      
      // 3. Buat canvas bayangan (offscreen) untuk hitung warna pixel
      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;
      
      offCtx.drawImage(img, 0, 0, cols, rows);
      const imageData = offCtx.getImageData(0, 0, cols, rows).data;

      // 4. Warnai background canvas utama jadi hitam pekat
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Hitung dimensi per "sel" karakter
      const cellWidth = canvas.width / cols;
      const cellHeight = canvas.height / rows;

      // 5. Setup Font di dalam canvas
      ctx.fillStyle = '#d4d4d8'; // Warna teks zinc-300
      ctx.textBaseline = 'top';
      ctx.textAlign = 'center';
      // Font disesuaikan proporsinya biar nutup celah
      ctx.font = `${Math.ceil(cellHeight * 1.2)}px monospace`;

      // 6. Gambar tiap karakter ke canvas
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          
          const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
          const charIndex = Math.floor((luminance / 255) * (ASCII_CHARS.length - 1));
          const char = ASCII_CHARS[charIndex];
          
          // Posisi X ditaruh di tengah sel
          ctx.fillText(char, x * cellWidth + cellWidth / 2, y * cellHeight);
        }
      }
    };
  }, [src]);

  return (
    // Wrapper-nya dipaksa full memenuhi parent (absolute inset-0 w-full h-full)
    <div 
      className="absolute inset-0 w-full h-full cursor-pointer bg-black"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Layer Bawah: Canvas ASCII (Sekarang ini support object-cover) */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full object-cover" 
      />

      {/* Layer Atas: Gambar Asli */}
      <motion.img 
        src={src}
        alt="Cover Asli"
        // class 'object-cover' dibalikin supaya gambar nge-fill layar persis kayak Canvas-nya
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: isHovered ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }} 
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }} 
      />
    </div>
  );
}