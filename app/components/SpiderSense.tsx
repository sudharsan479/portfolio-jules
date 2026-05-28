'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SpiderSense() {
  const [isActive, setIsActive] = useState(false);
  const [isEarthquake, setIsEarthquake] = useState(false);

  useEffect(() => {
    // Keyboard Easter Eggs
    let keys: string[] = [];
    const konamiCode = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    
    const handleKeyDown = (e: KeyboardEvent) => {
      keys.push(e.key.toLowerCase());
      keys = keys.slice(-10);
      
      if (keys.join(',') === konamiCode.join(',')) {
        setIsActive(true);
        setTimeout(() => setIsActive(false), 5000);
        keys = [];
      }
      
      if (keys.join('').endsWith('spidey')) {
        setIsActive(true);
        setTimeout(() => setIsActive(false), 5000);
      }
    };

    // Mobile Shake Easter Egg
    let lastX: number, lastY: number, lastZ: number;
    let threshold = 15;
    const handleMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      
      if (lastX !== undefined) {
        let deltaX = Math.abs(acc.x! - lastX);
        let deltaY = Math.abs(acc.y! - lastY);
        let deltaZ = Math.abs(acc.z! - lastZ);
        
        if ((deltaX > threshold && deltaY > threshold) || (deltaX > threshold && deltaZ > threshold) || (deltaY > threshold && deltaZ > threshold)) {
          setIsEarthquake(true);
          setTimeout(() => setIsEarthquake(false), 3000);
        }
      }
      lastX = acc.x!;
      lastY = acc.y!;
      lastZ = acc.z!;
    };

    window.addEventListener('keydown', handleKeyDown);
    if (typeof DeviceMotionEvent !== 'undefined' && typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      // iOS 13+ requires permission
    } else {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
          >
            <motion.div 
              animate={{ backgroundColor: ['rgba(239, 68, 68, 0.1)', 'rgba(59, 130, 246, 0.1)', 'rgba(239, 68, 68, 0.1)'] }}
              transition={{ duration: 0.2, repeat: Infinity }}
              className="absolute inset-0"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8], rotate: i * 45 }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                  className="absolute top-1/2 left-1/2 w-32 h-1 bg-primary rounded-full origin-left"
                  style={{ marginLeft: '40px' }}
                />
              ))}
            </div>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-primary text-white px-8 py-3 rounded-full font-black text-2xl italic tracking-tighter shadow-2xl"
            >
              SPIDER-SENSE TINGLING!
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEarthquake && (
          <motion.div
            animate={{ x: [-10, 10, -10, 10, 0], y: [-10, 10, 10, -10, 0] }}
            transition={{ duration: 0.1, repeat: 10 }}
            className="fixed inset-0 z-[101] pointer-events-none flex items-center justify-center bg-red-500/20"
          >
             <div className="bg-white text-black p-6 rounded-2xl font-bold shadow-2xl">
               Earthquake detected! Safe mode activated! 🛡️
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
