'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/app/lib/utils';

const projects = [
  { id: 1, title: 'Solstice Beats', category: 'Funky Poster', color: 'bg-pink-500' },
  { id: 2, title: 'Blob Theory', category: 'Promotional', color: 'bg-cyan-400' },
  { id: 3, title: 'Lumina Brand', category: 'Brand Identity', color: 'bg-emerald-400' },
  { id: 4, title: 'Midnight VHS', category: 'Retro Themed', color: 'bg-orange-500' },
  { id: 5, title: 'SILENCE', category: 'Tamil Short Film', color: 'bg-red-600' },
  { id: 6, title: 'Aura Store', category: 'E-commerce', color: 'bg-purple-600' },
];

export default function Projects() {
  const [index, setIndex] = useState(0);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <section id="projects" className="py-24 bg-zinc-950 overflow-hidden relative group/section">
      {/* Illuminating Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none z-50 opacity-0 group-hover/section:opacity-100 transition-opacity"
        style={{ x: cursorXSpring, y: cursorYSpring, translateX: '-50%', translateY: '-50%' }}
      />

      {/* Following Character */}
      <motion.div 
        className="fixed top-0 left-0 pointer-events-none z-[60] opacity-0 group-hover/section:opacity-100 transition-opacity"
        style={{ x: cursorXSpring, y: cursorYSpring, translateX: '20px', translateY: '20px' }}
      >
        <div className="bg-white text-black text-[10px] font-black px-2 py-1 rounded-full whitespace-nowrap shadow-xl">
          CHECK THIS OUT! 🕷️
        </div>
      </motion.div>

      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-black italic">FEATURED WORKS</h2>
            <p className="text-white/40 mt-4 font-bold uppercase tracking-widest">A glimpse into my creative laboratory</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIndex(Math.max(0, index - 1))}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={() => setIndex(Math.min(projects.length - 1, index + 1))}
              className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <motion.div 
          animate={{ x: `-${index * 80}%` }}
          transition={{ type: "spring", damping: 30, stiffness: 100 }}
          className="flex gap-8 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ right: 0, left: -(projects.length - 1) * 300 }}
        >
          {projects.map((p) => (
            <motion.div 
              key={p.id}
              className="min-w-[80%] md:min-w-[45%] lg:min-w-[30%] aspect-[4/5] rounded-[40px] overflow-hidden relative group"
            >
              <div className={cn("absolute inset-0 opacity-20", p.color)} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="text-primary font-black uppercase tracking-tighter text-sm mb-2">{p.category}</span>
                <h3 className="text-3xl font-black text-white">{p.title}</h3>
                <motion.button 
                  className="mt-6 flex items-center gap-2 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  VIEW CASE STUDY <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
