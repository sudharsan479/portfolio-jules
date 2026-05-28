'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ChamberAccess({ onSuccess, onClose }: { onSuccess: () => void, onClose: () => void }) {
  const [code, setCode] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length <= 4) {
      setCode(val);
      if (val === '4796') {
        setTimeout(onSuccess, 500);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6"
    >
      <div className="max-w-md w-full text-center">
        <h2 className="text-white/20 font-mono text-sm tracking-[0.5em] mb-8 uppercase">Authentication Required</h2>
        <div className="relative group">
          <input
            type="password"
            autoFocus
            value={code}
            onChange={handleChange}
            placeholder="0000"
            className="w-full bg-transparent text-center text-7xl font-mono tracking-widest text-primary outline-none"
          />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10 group-focus-within:bg-primary transition-colors" />
        </div>
        <button 
          onClick={onClose}
          className="mt-12 text-white/40 hover:text-white font-bold uppercase tracking-widest text-xs transition-colors"
        >
          Abort Mission
        </button>
      </div>
    </motion.div>
  );
}
