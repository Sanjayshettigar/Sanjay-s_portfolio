import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const JutsuVisuals = () => {
  const [activeEffect, setActiveEffect] = useState<string | null>(null);

  useEffect(() => {
    const handleJutsu = (e: any) => {
      const effect = e.detail;
      setActiveEffect(effect);
      setTimeout(() => setActiveEffect(null), 2000);
    };

    window.addEventListener('jutsu-activated', handleJutsu);
    return () => window.removeEventListener('jutsu-activated', handleJutsu);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      <AnimatePresence>
        {activeEffect === 'fire' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.2 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute w-[300px] h-[300px] bg-red-500/30 rounded-full blur-[60px]" />
          </motion.div>
        )}

        {activeEffect === 'lightning' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, repeat: 2 }}
            className="absolute inset-0 bg-blue-400/10"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-blue-200 w-1 h-full blur-sm"
                style={{
                  left: Math.random() * 100 + '%',
                  transform: `rotate(${Math.random() * 20 - 10}deg)`,
                  opacity: Math.random()
                }}
              />
            ))}
          </motion.div>
        )}

        {activeEffect === 'summon' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-64 h-64 border-4 border-white/20 rounded-full flex items-center justify-center animate-spin-slow">
              <div className="w-48 h-48 border-2 border-white/10 rounded-full flex items-center justify-center">
                <div className="w-32 h-32 border border-white/5 rounded-full" />
              </div>
            </div>
            <div className="absolute bg-white/20 w-40 h-40 rounded-full blur-3xl animate-ping" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
