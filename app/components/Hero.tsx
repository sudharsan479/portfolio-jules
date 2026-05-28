'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import InteractiveAvatar from './InteractiveAvatar';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = "Hi!, I'M SUDHARSAN graphic designer";

  useEffect(() => {
    const timer = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(interval);
      }, 50);
    }, 1000); // After loading
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-mesh pt-20">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 items-center">
        <div className="z-10 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <h1 className="text-5xl md:text-8xl font-black italic leading-[0.9] tracking-tighter text-white">
              {text.split(' ').map((word, i) => (
                <span key={i} className={word === 'SUDHARSAN' ? 'text-primary' : ''}>
                  {word}{' '}
                </span>
              ))}
              <motion.span 
                animate={{ opacity: [1, 0] }} 
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-2 h-16 bg-primary ml-2"
              />
            </h1>
            <p className="mt-8 text-xl text-white/50 font-bold uppercase tracking-widest max-w-lg">
              Visual Alchemist & Motion Architect crafting digital experiences that breathe.
            </p>
          </motion.div>
        </div>

        <div className="relative h-[600px] order-1 lg:order-2 flex items-center justify-center lg:justify-end">
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, type: 'spring' }}
            className="w-full h-full"
          >
            <InteractiveAvatar />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20">
        <span className="text-xs font-bold uppercase tracking-widest">Scroll to explore</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ duration: 2, repeat: Infinity }}
          className="w-1 h-12 bg-white/10 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-3 bg-primary rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
