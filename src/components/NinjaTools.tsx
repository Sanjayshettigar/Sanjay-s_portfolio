import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Flame, Wind, Droplets, Mountain, Sparkles } from 'lucide-react';

const HAND_SIGNS = [
  { id: 'bird', icon: Wind, label: 'Bird', color: 'text-blue-400' },
  { id: 'dragon', icon: Flame, label: 'Dragon', color: 'text-red-500' },
  { id: 'monkey', icon: Zap, label: 'Monkey', color: 'text-yellow-400' },
  { id: 'ox', icon: Mountain, label: 'Ox', color: 'text-stone-500' },
  { id: 'tiger', icon: Flame, label: 'Tiger', color: 'text-orange-500' },
  { id: 'boar', icon: Droplets, label: 'Boar', color: 'text-blue-500' },
];

const JUTSUS = [
  { name: 'Fire Style: Fireball Jutsu', sequence: ['tiger', 'dragon'], effect: 'fire' },
  { name: 'Chidori', sequence: ['ox', 'monkey', 'dragon'], effect: 'lightning' },
  { name: 'Summoning Jutsu', sequence: ['boar', 'monkey', 'bird'], effect: 'summon' },
  { name: 'Sharingan Activated', sequence: ['bird', 'tiger', 'ox'], effect: 'sharingan' },
];

export const NinjaTools = () => {
  const [sequence, setSequence] = useState<string[]>([]);
  const [activeJutsu, setActiveJutsu] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isSharingan, setIsSharingan] = useState(false);

  const addSign = (id: string) => {
    const newSequence = [...sequence, id].slice(-4);
    setSequence(newSequence);

    const matchedJutsu = JUTSUS.find(j => 
      newSequence.join(',').includes(j.sequence.join(','))
    );

    if (matchedJutsu) {
      setActiveJutsu(matchedJutsu.name);
      setSequence([]);
      
      if (matchedJutsu.effect === 'sharingan') {
        setIsSharingan(true);
        setTimeout(() => setIsSharingan(false), 10000);
      }

      // Dispatch custom event for global effects
      window.dispatchEvent(new CustomEvent('jutsu-activated', { detail: matchedJutsu.effect }));
      
      setTimeout(() => setActiveJutsu(null), 3000);
    }
  };

  return (
    <>
      {isSharingan && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center bg-red-900/10"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
            className="w-[150vmax] h-[150vmax] opacity-10"
            style={{
              background: `radial-gradient(circle, transparent 20%, #ff0000 21%, transparent 22%),
                           radial-gradient(circle, transparent 40%, #ff0000 41%, transparent 42%),
                           conic-gradient(from 0deg, transparent 0deg, #ff0000 1deg, transparent 2deg, transparent 120deg, #ff0000 121deg, transparent 122deg, transparent 240deg, #ff0000 241deg, transparent 242deg)`
            }}
          />
          <div className="absolute inset-0 border-[40px] border-red-600/20 mix-blend-overlay" />
        </motion.div>
      )}
      
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {activeJutsu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="bg-naruto-orange text-white px-6 py-3 rounded-full font-display font-bold text-lg shadow-[0_0_20px_rgba(255,122,0,0.5)] border-2 border-white/20"
          >
            {activeJutsu}!!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-end gap-2">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-ninja-gray/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl mb-2 grid grid-cols-3 gap-3"
            >
              {HAND_SIGNS.map((sign) => (
                <motion.button
                  key={sign.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => addSign(sign.id)}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <sign.icon className={`w-6 h-6 ${sign.color} group-hover:drop-shadow-[0_0_8px_currentColor]`} />
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{sign.label}</span>
                </motion.button>
              ))}
              <div className="col-span-3 pt-2 border-t border-white/5 flex gap-1 justify-center min-h-[20px]">
                {sequence.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 rounded-full bg-naruto-orange"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all border-2 ${isOpen ? 'bg-naruto-orange border-white/20' : 'bg-ninja-gray border-naruto-orange/30'}`}
        >
          <Sparkles className={`w-6 h-6 ${isOpen ? 'text-white' : 'text-naruto-orange'}`} />
        </motion.button>
      </div>
    </div>
    </>
  );
};
