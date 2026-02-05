"use client";
import { motion } from "framer-motion";

const researches = [
  { year: "2024", title: "AI in Human-Computer Interaction", journal: "IEEE Xplore" },
  { year: "2023", title: "Modern Web Performance Optimization", journal: "Tech Review" },
];

export default function ResearchPage() {
  return (
    <main className="pt-32 px-10 max-w-5xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-16"
      >
        Research <span className="text-gray-400">& Publications</span>
      </motion.h1>

      <div className="space-y-12">
        {researches.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col md:flex-row border-b border-gray-100 pb-8 justify-between items-start md:items-center hover:border-black transition-colors"
          >
            <div className="flex gap-10 items-center">
              <span className="text-gray-400 font-mono text-sm">{item.year}</span>
              <h2 className="text-2xl font-semibold group-hover:italic transition-all">{item.title}</h2>
            </div>
            <p className="text-gray-500 mt-2 md:mt-0 italic">{item.journal}</p>
          </motion.div>
        ))}
      </div>
    </main>
  );
}