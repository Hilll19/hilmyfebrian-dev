"use client";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative p-2 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-colors"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 0 : 180, scale: theme === "dark" ? 1 : 0 }}
        className="absolute inset-0 flex items-center justify-center text-yellow-500"
      >
        <Sun size={20} />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? -180 : 0, scale: theme === "dark" ? 0 : 1 }}
        className="flex items-center justify-center text-blue-500"
      >
        <Moon size={20} />
      </motion.div>
    </button>
  );
}