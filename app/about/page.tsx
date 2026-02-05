"use client";
import { motion } from "framer-motion";
import { 
  Code2, Cpu, Globe, Layout, Layers, Terminal, Database, Briefcase 
} from "lucide-react";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Kalau belum mounted, kasih div kosong dengan bg putih biar gak flash item
  if (!mounted) return <div className="min-h-screen bg-white" />;

  const techStack = [
    { name: "Frontend", tools: ["ReactJS", "Next.js", "Tailwind CSS", "Bootstrap"], icon: <Layout /> },
    { name: "Backend", tools: ["Laravel", "PHP", "CodeIgniter", "ExpressJS"], icon: <Terminal /> },
    { name: "Database", tools: ["MySQL", "PostgreSQL", "Firebase", "SAP Integration"], icon: <Database /> },
    { name: "Tools", tools: ["Git", "Postman", "API Testing", "Pentesting Web"], icon: <Cpu /> },
  ];

  return (
    <main className="min-h-screen bg-about-bg text-about-text transition-colors duration-300 pt-32 pb-20 px-6 md:px-20 lg:px-40">
      
      {/* SECTION 1: BIO */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter">
          About Me
        </h1>
        
        <div className="max-w-4xl space-y-8">
          <p className="text-2xl md:text-3xl font-bold leading-tight">
            Halo! Saya <span className="text-purple-600 font-black underline decoration-about-text decoration-4">Mochamad Hilmy Febrian</span>, lulusan President University.
          </p>
          <p className="text-xl leading-relaxed opacity-80">
            Saat ini, saya berkarier sebagai <span className="font-bold">IT Staff - System Development di PT Trimitra Chitrahasta</span>. Gue spesialis dalam membangun sistem internal perusahaan seperti integrasi SAP dan sistem pelacakan aset.
          </p>
        </div>
      </motion.section>

      {/* SECTION 2: EXPERIENCE SUMMARY */}
      <motion.section 
        className="mt-20 p-10 rounded-[40px] border-4 border-about-border bg-about-card shadow-2xl"
      >
        <div className="flex items-center gap-4 mb-10">
          <Briefcase className="text-purple-600" size={30} />
          <h2 className="text-3xl font-black">Quick Summary</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-2 border-l-4 border-purple-500 pl-4">
            <h3 className="opacity-50 font-black text-xs uppercase tracking-widest">Role</h3>
            <p className="font-bold text-xl uppercase">System Developer</p>
          </div>
          <div className="space-y-2 border-l-4 border-blue-500 pl-4">
            <h3 className="opacity-50 font-black text-xs uppercase tracking-widest">Education</h3>
            <p className="font-bold text-xl uppercase">President Uni</p>
          </div>
          <div className="space-y-2 border-l-4 border-emerald-500 pl-4">
            <h3 className="opacity-50 font-black text-xs uppercase tracking-widest">Impact</h3>
            <p className="font-bold text-xl uppercase">Billion IDR Savings</p>
          </div>
        </div>
      </motion.section>

      {/* SECTION 3: TECH STACK */}
      <motion.section className="mt-32">
        <h2 className="text-4xl font-black mb-12 border-b-8 border-about-card pb-4">Tech Stack</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {techStack.map((stack, index) => (
            <div key={index} className="p-8 rounded-3xl border-2 border-about-border bg-about-bg shadow-lg">
              <div className="flex items-center gap-4 mb-6 font-black text-xl">
                {stack.icon} {stack.name}
              </div>
              <div className="flex flex-wrap gap-2">
                {stack.tools.map((tool) => (
                  <span key={tool} className="text-xs font-bold py-2 px-4 rounded-xl bg-about-card border border-about-border">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 4: ACTIVITY */}
      <motion.section className="mt-32">
        <div className="w-full rounded-[40px] border-4 border-about-border bg-about-card p-10">
          <img 
            src="https://wakatime.com/share/@Hilll19/BAR_CHART_ID.svg" 
            alt="Stats" 
            className="w-full h-auto min-h-[300px] rounded-2xl dark:invert dark:contrast-125" 
          />
        </div>
      </motion.section>

    </main>
  );
}