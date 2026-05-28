'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import AvatarFace from './AvatarFace';

export default function Header() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  const handleActivity = useCallback(() => {
    setLastActivity(Date.now());
    if (isSleeping) setIsSleeping(false);
  }, [isSleeping]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isSleeping) {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 2000);
      }
    }, 10000);

    const idleInterval = setInterval(() => {
      if (Date.now() - lastActivity > 30000 && !isSleeping) {
        setIsSleeping(true);
      }
    }, 1000);

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('touchstart', handleActivity);

    return () => {
      clearInterval(interval);
      clearInterval(idleInterval);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
    };
  }, [lastActivity, isSleeping, handleActivity]);

  const navItems = [
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contacts', href: '#contacts' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, type: 'spring' }}
          className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary cursor-pointer"
        >
           <motion.div
            animate={isAnimating ? { 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
              y: [0, -5, 0]
            } : isSleeping ? {
              y: [0, 2, 0]
            } : {}}
            transition={isSleeping ? { duration: 2, repeat: Infinity } : { duration: 2 }}
            className="w-full h-full"
           >
             <AvatarFace isAnimating={isAnimating} isSleeping={isSleeping} />
             {isSleeping && (
               <motion.div 
                 animate={{ y: [-10, -20], x: [0, 5], opacity: [0, 1, 0] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="absolute top-0 right-0 text-white font-bold text-xs"
               >
                 Zzz
               </motion.div>
             )}
           </motion.div>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8 bg-black/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-white/70 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-full font-bold tracking-tight shadow-lg shadow-primary/20"
        onClick={() => window.dispatchEvent(new CustomEvent('open-chamber'))}
      >
        THE CHAMBER
      </motion.button>
    </header>
  );
}
