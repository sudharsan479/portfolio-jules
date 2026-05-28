'use client';

import { motion } from 'framer-motion';

export default function AvatarFace({ isAnimating, isSleeping = false }: { isAnimating?: boolean, isSleeping?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Face Base */}
      <circle cx="50" cy="50" r="45" fill="#fbd38d" />
      
      {/* Hair (Wavy Black) */}
      <path d="M10,50 Q10,10 50,10 Q90,10 90,50 Q80,40 50,45 Q20,40 10,50" fill="#1a202c" />
      
      {/* Eyes */}
      {isSleeping ? (
        <>
          <path d="M30,55 Q35,60 40,55" fill="none" stroke="#2d3748" strokeWidth="2" />
          <path d="M60,55 Q65,60 70,55" fill="none" stroke="#2d3748" strokeWidth="2" />
        </>
      ) : (
        <>
          <motion.circle 
            cx="35" cy="55" r="4" fill="#2d3748" 
            animate={isAnimating ? { scaleY: [1, 0.1, 1] } : {}}
            transition={{ duration: 0.2, repeat: 1 }}
          />
          <motion.circle 
            cx="65" cy="55" r="4" fill="#2d3748"
            animate={isAnimating ? { scaleY: [1, 0.1, 1] } : {}}
            transition={{ duration: 0.2, repeat: 1 }}
          />
        </>
      )}
      
      {/* Mouth */}
      {isSleeping ? (
        <circle cx="50" cy="75" r="3" fill="#2d3748" />
      ) : (
        <path d="M40,75 Q50,85 60,75" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
