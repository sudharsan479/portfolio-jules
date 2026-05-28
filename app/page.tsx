'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChamberAccess from './components/chamber/ChamberAccess';
import ChamberLoading from './components/chamber/ChamberLoading';
import Chamber from './components/chamber/Chamber';
import SpiderSense from './components/SpiderSense';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isChamberOpen, setIsChamberOpen] = useState(false);
  const [isChamberLoading, setIsChamberLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    
    const handleOpenChamber = () => setIsChamberOpen(true);
    window.addEventListener('open-chamber', handleOpenChamber);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('open-chamber', handleOpenChamber);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.2, 1], opacity: 1, rotate: [0, 360] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-24 h-24 border-t-4 border-r-4 border-primary rounded-full shadow-[0_0_30px_rgba(239,68,68,0.5)]"
        />
        <motion.p 
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute bottom-10 font-black tracking-widest text-primary uppercase"
        >
          Initializing Creativity...
        </motion.p>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen bg-black">
      <Header />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <SpiderSense />

      <AnimatePresence>
        {isChamberOpen && (
          <ChamberAccess 
            onSuccess={() => {
              setIsChamberOpen(false);
              setIsChamberLoading(true);
            }} 
            onClose={() => setIsChamberOpen(false)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isChamberLoading && (
          <ChamberLoading onComplete={() => setIsChamberLoading(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* The Chamber itself is toggled by ChamberLoading completion usually, but here we can manage state */}
        {!isChamberLoading && !isLoading && window.location.hash === '#chamber' && (
           <Chamber onExit={() => window.location.hash = ''} />
        )}
      </AnimatePresence>
    </main>
  );
}
