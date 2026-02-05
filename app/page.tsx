"use client";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Cpu, Globe, Layout, Palette, Zap, Database, Box, BarChart3 } from "lucide-react";
import Link from "next/link";
import DraggableLanyard from "./components/DraggableLanyard";

export default function Home() {
  return (
    <main className="relative mt-10 min-h-screen w-full bg-background text-foreground transition-colors duration-500 overflow-x-hidden flex flex-col">
      
      {/* 1. BACKGROUND BLOBS */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[0%] right-[-5%] w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[120px] animate-blob animation-delay-2000" />
      </div>

      {/* 2. HERO SECTION */}
      <section className="h-screen flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-6xl flex flex-col items-center text-center">
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-[130px] font-bold tracking-tighter leading-[0.85] mb-10 uppercase"
          >
            <span className="text-foreground">Fullstack</span> <br />           
            <span className="text-zinc-500 italic font-medium lowercase">Developer</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-sm md:text-lg text-zinc-600 dark:text-zinc-400 mb-12 leading-relaxed font-medium"
          >
            Fresh Graduate Informatics dari <span className="text-foreground">President University</span>. <br className="hidden md:block"/>
            Fokus pada pengembangan <span className="text-foreground border-b-2 border-purple-500/30 pb-1">Enterprise Systems</span> dan <span className="text-foreground font-mono bg-zinc-100 dark:bg-white/5 px-2 py-0.5 rounded">Scalable Web Applications.</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 items-center justify-center"
          >
            <Link href="/work" className="group w-44 h-14 flex items-center justify-center gap-2 bg-foreground text-background rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-all active:scale-95">
              Lihat Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link href="/contact" className="w-44 h-14 flex items-center justify-center border-2 border-foreground rounded-full font-bold text-sm hover:bg-foreground/5 transition-all active:scale-95">
              Hubungi Saya
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 w-full flex flex-col lg:flex-row gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Tentang Saya</h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-4">
            Saya adalah seorang Programmer di <span className="font-semibold text-foreground">PT Trimitra Chitrahasta</span>. Saya memiliki pengalaman membangun sistem internal manufaktur yang kompleks dan integrasi API pihak ketiga.
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
            Keahlian saya mencakup Laravel, ReactJS, dan Next.js, dengan fokus pada efisiensi operasional bisnis melalui solusi digital yang inovatif.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex items-center justify-center"
        >
          <DraggableLanyard />
        </motion.div>
      </section>

      {/* 4. PROJECTS & RESEARCH SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Work & Experience</h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl">
            Beberapa sistem kritikal yang telah saya kembangkan untuk efisiensi bisnis dan manajemen aset.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT SIDE: PROJECTS */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-foreground">Featured Work</h3>
            
            {/* Project Card 1: Polybox Tracking */}
            <div className="group relative bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-zinc-900 dark:to-zinc-800 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <Box className="text-purple-600 dark:text-purple-400" size={28} />
                  <ArrowRight size={18} className="text-zinc-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h4 className="text-xl font-bold text-black dark:text-white mb-2">Tracking Polybox & Rack</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Sistem monitoring peredaran aset internal & eksternal. Berhasil mereduksi kerugian aset senilai miliaran rupiah per tahun.</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-purple-500/20 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">Laravel</span>
                  <span className="text-xs bg-purple-500/20 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">QR Code</span>
                  <span className="text-xs bg-purple-500/20 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">MySQL</span>
                </div>
              </div>
            </div>

            {/* Project Card 2: SAP Integration */}
            <div className="group relative bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-zinc-900 dark:to-zinc-800 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <Database className="text-blue-600 dark:text-blue-400" size={28} />
                  <ArrowRight size={18} className="text-zinc-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h4 className="text-xl font-bold text-black dark:text-white mb-2">Web PR Integration with SAP</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Interface Purchase Requisition yang terintegrasi langsung dengan SAP melalui API Consult untuk efisiensi lisensi user SAP.</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-blue-500/20 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">API Integration</span>
                  <span className="text-xs bg-blue-500/20 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">SAP</span>
                  <span className="text-xs bg-blue-500/20 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">Backend</span>
                </div>
              </div>
            </div>

             {/* Project Card 3: CITIFIN Hajj */}
             <div className="group relative bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-zinc-900 dark:to-zinc-800 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <Globe className="text-green-600 dark:text-green-400" size={28} />
                  <ArrowRight size={18} className="text-zinc-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h4 className="text-xl font-bold text-black dark:text-white mb-2">CITIFIN Hajj Application</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Aplikasi manajemen pendaftaran Haji, otomasi billing debt card, dan PDF generation untuk klien CITIFIN.</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-300 px-2 py-1 rounded-full">Laravel</span>
                  <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-300 px-2 py-1 rounded-full">Fullstack</span>
                </div>
              </div>
            </div>

            <Link href="/work" className="mt-4 w-full py-4 rounded-xl text-center font-bold text-foreground hover:bg-foreground/5 transition-all border-dashed-custom">
              Lihat Semua Projects →
            </Link>
          </motion.div>

          {/* RIGHT SIDE: RESEARCH & FUTURE PROJECTS */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-foreground">Active Research & Next</h3>
            
            {/* Research Card 1: SAP PO Interface */}
            <div className="group relative bg-gradient-to-br from-purple-500/20 to-purple-500/5 dark:from-purple-500/10 dark:to-purple-500/5 border border-purple-200 dark:border-purple-500/20 rounded-2xl p-6 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative z-10">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">Upcoming Project</span>
                <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-purple-600 transition-colors">SAP PO Interface System</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Pengembangan sistem interface untuk Purchase Order yang tersinkronisasi dengan core SAP perusahaan.</p>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>🚀 Status: Planning</span>
                </div>
              </div>
            </div>

            {/* Research Card 2 */}
            <div className="group relative bg-gradient-to-br from-blue-500/20 to-blue-500/5 dark:from-blue-500/10 dark:to-blue-500/5 border border-blue-200 dark:border-blue-500/20 rounded-2xl p-6 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative z-10">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">Research</span>
                <h4 className="text-lg font-bold text-foreground mb-2">Logistics Efficiency Optimization</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Studi mengenai algoritma tracking untuk meminimalisir loss-rate pada aset logistik manufaktur.</p>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>📅 In Progress</span>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 flex flex-col items-center justify-center text-center">
              <BarChart3 className="text-zinc-400 mb-4" size={40} />
              <h4 className="text-lg font-bold text-zinc-500">More Research Coming Soon</h4>
              <p className="text-sm text-zinc-400">Sedang mendalami integrasi sistem ERP dan otomasi data manufaktur.</p>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="py-20 border-t border-zinc-200 dark:border-white/5 text-center">
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">
          © 2024 Mochamad Hilmy Febrian
        </p>
      </footer>
    </main>
  );
}