import React from 'react';
import { motion } from 'motion/react';
import { Flame, Wind, Zap, Droplets, Mountain } from 'lucide-react';

const skills = [
  { name: 'Python Style', icon: Flame, color: 'text-red-500', desc: 'Django, FastAPI & Automation' },
  { name: 'Frontend Style', icon: Wind, color: 'text-green-400', desc: 'React, JS & Tailwind CSS' },
  { name: 'Lightning Style', icon: Zap, color: 'text-yellow-400', desc: 'Java, C++, C & DSA' },
  { name: 'Database Style', icon: Droplets, color: 'text-blue-400', desc: 'SQL & Data Management' },
  { name: 'Tool Style', icon: Mountain, color: 'text-amber-700', desc: 'Git, GitHub & VS Code' },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16 chakra-text-glow"
        >
          Elemental Jutsu <span className="text-naruto-orange">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="bg-ninja-gray/50 border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center backdrop-blur-sm hover:border-naruto-orange/50 transition-colors group"
            >
              <motion.div 
                whileHover={{ 
                  scale: 1.2, 
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.3 }
                }}
                className={`p-4 rounded-full bg-white/5 mb-4 group-hover:blue-chakra-glow transition-all`}
              >
                <skill.icon className={`w-10 h-10 ${skill.color}`} />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
              <p className="text-sm text-gray-400">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
