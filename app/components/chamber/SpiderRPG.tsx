'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SpiderRPG() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameOver'>('start');
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (gameState !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let player = { x: 50, y: 300, width: 40, height: 40, dy: 0, jumping: false };
    let obstacles: any[] = [];
    let frame = 0;

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Ground
      ctx.fillStyle = '#333';
      ctx.fillRect(0, 340, canvas.width, 60);

      // Physics
      player.dy += 0.8;
      player.y += player.dy;
      if (player.y > 300) {
        player.y = 300;
        player.dy = 0;
        player.jumping = false;
      }

      // Draw Player
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.roundRect(player.x, player.y, player.width, player.height, 10);
      ctx.fill();

      // Spawn
      if (frame % 80 === 0) {
        obstacles.push({ x: canvas.width, y: 310, width: 30, height: 30 });
      }

      // Obstacles
      obstacles.forEach((obs, i) => {
        obs.x -= 7;
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        if (player.x < obs.x + obs.width && player.x + player.width > obs.x && player.y < obs.y + obs.height && player.y + player.height > obs.y) {
          setGameState('gameOver');
        }
      });

      obstacles = obstacles.filter(o => o.x > -50);
      setScore(s => s + 1);
      frame++;
      animationFrameId = requestAnimationFrame(loop);
    };

    const handleJump = () => { if (!player.jumping) { player.dy = -15; player.jumping = true; } };
    window.addEventListener('keydown', (e) => e.code === 'Space' && handleJump());
    loop();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleJump);
    };
  }, [gameState]);

  return (
    <div className="relative bg-zinc-900 p-4 rounded-3xl overflow-hidden max-w-4xl mx-auto my-12 border-2 border-primary/20 shadow-2xl">
      <div className="absolute top-4 left-4 text-white font-mono z-10">SCORE: {Math.floor(score/10)}</div>
      <canvas ref={canvasRef} width={800} height={400} className="w-full h-auto rounded-xl" />
      <AnimatePresence>
        {gameState !== 'playing' && (
          <motion.div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-center">
             <h2 className="text-4xl font-black mb-4 uppercase">{gameState === 'start' ? 'Spider Mission' : 'Wasted'}</h2>
             <button onClick={() => { setScore(0); setGameState('playing'); }} className="bg-primary text-white px-8 py-3 rounded-full font-bold uppercase">
               {gameState === 'start' ? 'Start' : 'Retry'}
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
