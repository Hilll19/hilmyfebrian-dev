"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ finishLoading }: { finishLoading: () => void }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(finishLoading, 300);
          return 100;
        }
        
        // Tambah angka random antara 1 sampai 5
        const increment = Math.floor(Math.random() * 5) + 1;
        const nextValue = prev + increment;
        
        return nextValue > 100 ? 100 : nextValue;
      });
    }, 40); // Interval agak lambat dikit gapapa karena naiknya langsung banyak

    return () => clearInterval(interval);
  }, [finishLoading]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -1000 }} // Animasi slide up saat selesai
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white"
    >
      <motion.h1 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="text-6xl font-bold mb-4"
      >
        {percent}%
      </motion.h1>
      <div className="w-64 h-[2px] bg-gray-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          className="h-full bg-white"
        />
      </div>
    </motion.div>
  );
}