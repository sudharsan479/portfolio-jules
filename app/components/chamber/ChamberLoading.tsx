'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ChamberLoading({ onComplete }: { onComplete: () => void }) {
  const [variation] = useState(() => Math.floor(Math.random() * 5));

  useEffect(() => {
    const timer = setTimeout(onComplete, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 2 }}
      className="fixed inset-0 z-[200] bg-black flex items-center justify-center overflow-hidden"
    >
      {variation === 0 ? (
        <div className="relative">
          <motion.div 
            animate={{ 
              scale: [0, 100],
              rotate: [0, 180]
            }}
            transition={{ duration: 4, ease: "easeIn" }}
            className="w-2 h-2 rounded-full bg-primary"
          />
          <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-black italic text-4xl">SPIDER-PORTAL OPENING</p>
        </div>
      ) : (
        <motion.div 
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-primary font-mono text-xl"
        >
          DECRYPTING PERSONAL DATA...
        </motion.div>
      )}
    </motion.div>
  );
}
