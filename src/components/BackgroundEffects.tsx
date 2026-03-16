import React from 'react';
import { motion } from 'motion/react';

export const SmokeEffect = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white/5 blur-[100px] rounded-full"
          initial={{ 
            width: Math.random() * 400 + 200, 
            height: Math.random() * 400 + 200,
            x: Math.random() * 100 - 50 + '%',
            y: Math.random() * 100 - 50 + '%',
            opacity: 0 
          }}
          animate={{ 
            x: [
              Math.random() * 100 - 50 + '%', 
              Math.random() * 100 - 50 + '%', 
              Math.random() * 100 - 50 + '%'
            ],
            y: [
              Math.random() * 100 - 50 + '%', 
              Math.random() * 100 - 50 + '%', 
              Math.random() * 100 - 50 + '%'
            ],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ 
            duration: Math.random() * 20 + 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      ))}
    </div>
  );
};

export const EmberParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-naruto-orange rounded-full"
          initial={{ 
            x: Math.random() * 100 + 'vw', 
            y: '110vh',
            opacity: Math.random() 
          }}
          animate={{ 
            y: '-10vh',
            x: `calc(${Math.random() * 100}vw + ${Math.random() * 100 - 50}px)`,
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: Math.random() * 5 + 5, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
          style={{
            boxShadow: '0 0 5px #ff7a00'
          }}
        />
      ))}
    </div>
  );
};
