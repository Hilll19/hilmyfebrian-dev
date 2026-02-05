"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function DraggableLanyard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardPos, setCardPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !isDragging) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top;

    // Constrain movement within bounds
    const maxX = 80;
    const maxY = 200;

    setCardPos({
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-30, Math.min(maxY, y)),
    });
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    // Snap back to original position
    setCardPos({ x: 0, y: 0 });
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    // Snap back to original position
    setCardPos({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-96 flex items-start justify-center cursor-grab active:cursor-grabbing select-none"
    >
      {/* Attachment Point */}
      <div className="absolute top-4 z-20 w-2 h-2 bg-foreground/60 rounded-full" />

      {/* Flexible Cord/String SVG */}
      <svg
        className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none z-10 overflow-visible"
        width="300"
        height="350"
        viewBox="0 0 300 350"
        style={{
          filter: "drop-shadow(0 0 4px rgba(0,0,0,0.1))",
        }}
      >
        <defs>
          <filter id="cordBlur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" />
          </filter>
        </defs>
        <motion.path
          d={`M 150 10 Q ${150 + cardPos.x * 0.3} 80 ${150 + cardPos.x} ${cardPos.y + 60}`}
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          className="text-foreground/50"
          animate={{
            d: `M 150 10 Q ${150 + cardPos.x * 0.3} 80 ${150 + cardPos.x} ${cardPos.y + 60}`,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
        />
      </svg>

      {/* Lanyard Card */}
      <motion.div
        animate={{ x: cardPos.x, y: cardPos.y + 80 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        onMouseDown={handleMouseDown}
        className="absolute w-40 bg-white dark:bg-zinc-900 border-2 border-foreground/20 dark:border-white/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-purple-500/20 transition-shadow"
      >
        {/* Photo Section */}
        <div className="relative w-full h-40 bg-gradient-to-br from-purple-400 to-blue-500 overflow-hidden">
          <Image
            src="/hilmy2.jpeg"
            alt="Hilmy Febrian"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>

        {/* Card Info */}
        <div className="p-4 text-center">
          <h3 className="text-sm font-bold text-foreground mb-1">
            Hilmy Febrian
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
            Frontend Developer
          </p>
          
          {/* Status Badge */}
          <div className="flex items-center justify-center gap-1 bg-purple-500/10 dark:bg-purple-600/20 border border-purple-500/30 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400">
              Available
            </span>
          </div>
        </div>
      </motion.div>

      {/* Interactive Hint */}
      {!isDragging && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 text-xs text-zinc-500 text-center pointer-events-none"
        >
          Drag card for fun ✨
        </motion.div>
      )}
    </div>
  );
}
