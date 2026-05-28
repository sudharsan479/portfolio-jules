'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import SpiderRPG from './SpiderRPG';

const characters = [
  '🕷️', '🕸️', '🛡️', '⚔️', '🏴‍☠️', '⛏️', '👑', '🦊', '🏎️', '🐉', '⚡', '🪄', '🍌'
];

export default function Chamber({ onExit }: { onExit: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 z-[150] bg-zinc-950 overflow-y-auto pb-24"
    >
      <button 
        onClick={onExit}
        className="fixed top-8 right-8 z-[160] bg-white text-black p-4 rounded-full hover:rotate-90 transition-transform"
      >
        <X />
      </button>

      <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        <h2 className="text-white/40 font-bold uppercase tracking-[1em] mb-4">WELCOME TO THE NEXUS</h2>
        
        <div className="relative group">
          <h1 className="text-[15vw] font-black italic tracking-tighter leading-none text-transparent bg-clip-text bg-white/10 select-none">
            SUDHARSAN
          </h1>
          
          {/* Overfilled Characters popping out */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {"SUDHARSAN".split('').map((char, i) => (
              <div key={i} className="relative w-[1.5em] flex justify-center">
                <motion.span 
                  className="text-white opacity-20 text-[15vw] font-black italic"
                >
                  {char}
                </motion.span>
                {/* Popping characters */}
                {[1, 2, 3].map((_, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1, 1, 0],
                      x: [0, (Math.random() - 0.5) * 100],
                      y: [0, (Math.random() - 0.5) * 100],
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                    className="absolute text-4xl pointer-events-auto"
                  >
                    {characters[Math.floor(Math.random() * characters.length)]}
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-primary font-black italic text-4xl">
            SPIDER-MAN THEMED EXPERIENCES
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 mb-24">
         <h3 className="text-2xl font-bold uppercase tracking-widest mb-8 border-l-4 border-primary pl-4">Interactive Training Ground</h3>
         <SpiderRPG />
      </div>

      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-black italic mb-12">HOBBIES & OBSESSIONS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { name: 'Sketching', icon: '🎨' },
               { name: 'Guitar', icon: '🎸' },
               { name: 'Gaming', icon: '🎮' },
               { name: 'Travel', icon: '✈️' }
             ].map(h => (
               <motion.div 
                 key={h.name} 
                 whileHover={{ scale: 1.05, y: -10 }}
                 className="h-60 bg-zinc-900 rounded-[40px] flex flex-col items-center justify-center gap-4 font-bold text-2xl uppercase border border-white/5 hover:border-primary/50 transition-all group"
               >
                 <span className="text-6xl group-hover:scale-125 transition-transform">{h.icon}</span>
                 {h.name}
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Movie Directory Section */}
      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <h2 className="text-6xl font-black italic mb-4">THE DIRECTORY</h2>
          <p className="text-white/40 font-bold uppercase tracking-widest mb-12">Movies, Shows & Games that define me</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
             {['Spider-Man', 'Iron Man', 'One Piece', 'Naruto', 'GTA', 'GoT'].map(m => (
               <div key={m} className="aspect-[2/3] bg-zinc-900 rounded-2xl overflow-hidden relative group cursor-pointer">
                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-black italic text-center px-4">{m}</span>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
