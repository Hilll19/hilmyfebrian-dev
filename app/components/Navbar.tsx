"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Work", path: "/work" },
    { name: "Research", path: "/research" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-max">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center p-1.5 bg-white/70 dark:bg-black/40 backdrop-blur-2xl border border-black/[0.08] dark:border-white/10 rounded-full shadow-xl"
      >
        <div className="flex items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path} 
                className="relative px-5 py-2 text-[13px] font-semibold transition-all no-underline inline-block"
              >
                {isActive && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-black dark:bg-white rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 transition-colors duration-300 ${
                  isActive 
                    ? "text-white dark:text-black" 
                    : "text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white"
                }`}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="w-[1px] h-4 bg-black/[0.1] dark:bg-white/[0.1] mx-2" />

        <div className="pr-1.5">
          <ThemeToggle />
        </div>
      </motion.div>
    </nav>
  );
}