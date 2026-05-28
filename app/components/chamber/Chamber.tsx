'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import SpiderRPG from './SpiderRPG';

export default function Chamber({ onExit }: { onExit: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 z-[150] bg-zinc-950 overflow-y-auto"
    >
      <button 
        onClick={onExit}
        className="fixed top-8 right-8 z-[160] bg-white text-black p-4 rounded-full hover:rotate-90 transition-transform"
      >
        <X />
      </button>

      <section className="h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-[15vw] font-black italic tracking-tighter leading-none relative">
          SUDHARSAN
          <motion.span 
            className="absolute -top-10 -right-10 text-primary text-4xl"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            🕷️
          </motion.span>
        </h1>
        <p className="text-xl font-bold uppercase tracking-[1em] text-white/20 mt-4">Welcome to my sanctuary</p>
      </section>

      <SpiderRPG />

      {/* Other sections like Hobbies etc would go here */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-black italic mb-12">HOBBIES</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Sketching', 'Guitar', 'Gaming', 'Travel'].map(h => (
               <div key={h} className="h-40 bg-zinc-900 rounded-3xl flex items-center justify-center font-bold text-2xl uppercase border border-white/5 hover:border-primary transition-all">
                 {h}
               </div>
             ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
