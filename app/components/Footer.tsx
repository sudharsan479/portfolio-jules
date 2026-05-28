'use client';

import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail, Globe } from 'lucide-react';
import { cn } from '@/app/lib/utils';

const socials = [
  { name: 'Instagram', icon: Instagram, color: 'hover:shadow-[0_0_20px_#E1306C]', bg: 'hover:bg-[#E1306C]', href: '#' },
  { name: 'LinkedIn', icon: Linkedin, color: 'hover:shadow-[0_0_20px_#0077B5]', bg: 'hover:bg-[#0077B5]', href: '#' },
  { name: 'Gmail', icon: Mail, color: 'hover:shadow-[0_0_20px_#DB4437]', bg: 'hover:bg-[#DB4437]', href: '#' },
  { name: 'Agency', icon: Globe, color: 'hover:shadow-[0_0_20px_#3b82f6]', bg: 'hover:bg-[#3b82f6]', href: '#' },
];

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="text-white/20 font-bold uppercase tracking-widest text-sm">© 2026 SUDHARSAN DESIGN</p>
        
        <div className="flex gap-4">
          {socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 transition-all duration-300",
                social.bg,
                social.color
              )}
            >
              <social.icon className="w-6 h-6" />
            </motion.a>
          ))}
        </div>

        <p className="text-white/20 font-bold uppercase tracking-widest text-sm italic">KEEP CREATING.</p>
      </div>
    </footer>
  );
}
