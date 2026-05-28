'use client';

import { motion } from 'framer-motion';
import { cn } from '@/app/lib/utils';
import { SiCanva, SiFigma, SiBlender, SiGoogleads, SiMeta, SiFramer } from 'react-icons/si';

const skills = [
  { name: 'Canva', icon: SiCanva, color: 'bg-blue-500', desc: 'Visual storytelling and social graphics expert.' },
  { name: 'Figma', icon: SiFigma, color: 'bg-purple-500', desc: 'UI/UX precision and interactive prototyping.' },
  { name: 'Framer', icon: SiFramer, color: 'bg-white text-black', desc: 'Advanced web interactions and magic motion.' },
  { name: 'Blender', icon: SiBlender, color: 'bg-orange-500', desc: '3D modeling and immersive world building.' },
  { name: 'Google Ads', icon: SiGoogleads, color: 'bg-yellow-500', desc: 'Performance marketing and strategic reach.' },
  { name: 'Meta Ads', icon: SiMeta, color: 'bg-blue-600', desc: 'Targeted scaling and audience resonance.' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-black mb-16 italic text-glow">SKILLS ARCHIVE</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ delay: i * 0.1 }}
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
