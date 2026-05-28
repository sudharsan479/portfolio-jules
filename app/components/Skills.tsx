'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/app/lib/utils';
import { SiCanva, SiFigma, SiBlender, SiGoogleads, SiMeta, SiFramer } from 'react-icons/si';

const skills = [
  { name: 'Canva', icon: SiCanva, color: 'bg-blue-500', desc: 'Visual storytelling and social graphics expert.', pos: { x: -100, y: -100 } },
  { name: 'Figma', icon: SiFigma, color: 'bg-purple-500', desc: 'UI/UX precision and interactive prototyping.', pos: { x: 100, y: -100 } },
  { name: 'Framer', icon: SiFramer, color: 'bg-white text-black', desc: 'Advanced web interactions and magic motion.', pos: { x: -150, y: 0 } },
  { name: 'Blender', icon: SiBlender, color: 'bg-orange-500', desc: '3D modeling and immersive world building.', pos: { x: 150, y: 0 } },
  { name: 'Google Ads', icon: SiGoogleads, color: 'bg-yellow-500', desc: 'Performance marketing and strategic reach.', pos: { x: -100, y: 100 } },
  { name: 'Meta Ads', icon: SiMeta, color: 'bg-blue-600', desc: 'Targeted scaling and audience resonance.', pos: { x: 100, y: 100 } },
];

export default function Skills() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const clusterOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 0]);
  const clusterScale = useTransform(scrollYProgress, [0, 0.2], [0.5, 1]);

  return (
    <section id="skills" ref={containerRef} className="py-24 bg-black relative min-h-[150vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <h2 className="absolute top-20 text-4xl md:text-6xl font-black italic text-glow z-30">SKILLS ARCHIVE</h2>
        
        {/* Cluster Animation */}
        <motion.div 
          style={{ opacity: clusterOpacity, scale: clusterScale }}
          className="relative w-64 h-64 flex items-center justify-center z-20"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={`cluster-${skill.name}`}
              initial={{ x: 0, y: 0 }}
              whileInView={{ x: skill.pos.x, y: skill.pos.y }}
              transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.2 }}
              className={cn("absolute w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shadow-2xl shadow-primary/20", skill.color)}
            >
              <skill.icon />
            </motion.div>
          ))}
        </motion.div>

        {/* Grid Animation */}
        <div className="container mx-auto px-6 mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="group bg-zinc-900 rounded-[32px] p-8 border border-white/5 hover:border-primary/50 transition-all"
            >
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-3xl", skill.color)}>
                <skill.icon />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{skill.name}</h3>
              <p className="text-white/40 font-medium leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
