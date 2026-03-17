import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sword } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background Symbol */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-[80vw] h-[80vw] text-white animate-pulse">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M50 5L50 95 M5 50L95 50" stroke="currentColor" strokeWidth="0.5" />
          <path d="M50 20 C 30 20, 20 40, 50 80 C 80 40, 70 20, 50 20" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-20 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-naruto-orange/10 border border-naruto-orange/20 text-naruto-orange text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 bg-naruto-orange rounded-full animate-ping" />
            Active Shinobi Developer
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-black leading-none mb-6">
            I AM <br />
            <span className="text-naruto-orange chakra-text-glow uppercase">Sanjay</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-lg mb-10 leading-relaxed">
            I am a <span className="text-white font-bold">Full Stack Developer</span> specializing in <span className="text-naruto-orange">Django</span>. I build powerful backend systems and intelligent solutions with the precision of a master shinobi.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-naruto-orange text-white rounded-full font-bold flex items-center gap-2 shadow-lg shadow-naruto-orange/20 hover:blue-chakra-glow transition-all"
            >
              View My Missions <ChevronRight className="w-5 h-5" />
            </motion.button>
            <div className="flex gap-2">
              <motion.a
                href="/sanjayresume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold hover:bg-white/10 transition-all flex items-center gap-2"
              >
                View Resume
              </motion.a>
              <motion.a
                href="/sanjayresume.pdf"
                download="Sanjay_Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-4 bg-white/10 border border-naruto-orange/30 text-naruto-orange rounded-full font-bold hover:bg-naruto-orange hover:text-white transition-all flex items-center gap-2"
              >
                Download
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Character Placeholder / Stylized Image */}
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
            <div className="absolute inset-0 bg-naruto-orange/20 rounded-full blur-[100px] chakra-aura" />
            <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-ninja-gray/50 backdrop-blur-md">
              <img 
                src="/myimg.jpeg" 
                alt="Sanjay - Shinobi Developer" 
                className="w-full h-full object-cover object-top transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ninja-dark via-transparent to-transparent opacity-60" />
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-xl rounded-xl border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-naruto-orange flex items-center justify-center">
                    <Sword className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Current Jutsu</div>
                    <div className="text-sm font-bold">Full Stack Developer</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
