'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/app/lib/utils';

export default function Contact() {
  const [form, setForm] = useState({ name: '', purpose: '', country: '', budget: '', mail: '' });
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [typedText, setTypedText] = useState('');

  const handlePreview = () => {
    setIsPreviewing(true);
    let fullText = `Dear Sudharsan,\n\nI am ${form.name} from ${form.country}. I'm reaching out regarding a ${form.purpose} project with a budget of ${form.budget}.\n\nYou can reach me at ${form.mail}.\n\nBest regards.`;
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 20);
  };

  return (
    <section id="contacts" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-7xl md:text-9xl font-black mb-4 tracking-tighter italic">LET'S WORK TOGETHER</h2>
        <p className="text-xl text-white/60 mb-12 max-w-2xl font-medium">READY TO BRING YOUR VISION TO LIFE? I'M JUST ONE CLICK AWAY.</p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 bg-zinc-900/50 p-8 rounded-[40px] border border-white/10 backdrop-blur-xl">
            <input 
              placeholder="YOUR NAME" 
              className="w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-primary transition-colors font-bold text-xl uppercase"
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
            <input 
              placeholder="PURPOSE (POSTER, LOGO, ADS...)" 
              className="w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-primary transition-colors font-bold text-xl uppercase"
              onChange={(e) => setForm({...form, purpose: e.target.value})}
            />
            <select 
              className="w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-primary transition-colors font-bold text-xl uppercase text-white/40"
              onChange={(e) => setForm({...form, country: e.target.value})}
            >
              <option value="">SELECT COUNTRY</option>
              <option value="India">🇮🇳 INDIA (₹)</option>
              <option value="USA">🇺🇸 USA ($)</option>
              <option value="Europe">🇪🇺 EUROPE (€)</option>
            </select>
            <input 
              placeholder="BUDGET" 
              className="w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-primary transition-colors font-bold text-xl uppercase"
              onChange={(e) => setForm({...form, budget: e.target.value})}
            />
            <input 
              placeholder="YOUR EMAIL" 
              className="w-full bg-transparent border-b-2 border-white/10 py-4 outline-none focus:border-primary transition-colors font-bold text-xl uppercase"
              onChange={(e) => setForm({...form, mail: e.target.value})}
            />

            <button 
              onClick={handlePreview}
              className="w-full bg-white text-black py-6 rounded-full font-black text-2xl hover:bg-primary hover:text-white transition-all active:scale-95"
            >
              CRAFT REQUEST
            </button>
          </div>

          <AnimatePresence>
            {isPreviewing && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-12 rounded-[40px] text-black shadow-2xl relative min-h-[400px] flex flex-col"
              >
                <div className="font-mono text-lg whitespace-pre-wrap flex-1">{typedText}</div>
                
                {typedText.length > 50 && (
                  <motion.button
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="mt-8 bg-black text-white py-4 rounded-full font-bold text-xl"
                    onClick={() => setIsSent(true)}
                  >
                    BOOK NOW
                  </motion.button>
                )}

                <AnimatePresence>
                  {isSent && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute inset-0 bg-primary rounded-[40px] flex flex-col items-center justify-center text-white"
                    >
                      <motion.div
                        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                        transition={{ duration: 1 }}
                        className="w-32 h-32 bg-yellow-400 rounded-full border-4 border-yellow-200 flex items-center justify-center text-4xl font-black mb-6"
                      >
                        $
                      </motion.div>
                      <h3 className="text-4xl font-black italic">THANKS {form.name}!</h3>
                      <p className="mt-2 font-bold opacity-80 uppercase tracking-widest">TOKEN HAS BEEN SENT</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
