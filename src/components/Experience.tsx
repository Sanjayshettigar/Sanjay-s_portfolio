import React from 'react';
import { motion } from 'motion/react';
import { Scroll, Award, Star, Trophy } from 'lucide-react';

const journey = [
  {
    year: "2023",
    title: "PU College Graduate",
    company: "Excellent PU College Kundapura",
    desc: "Completed 1st and 2nd PU with 91.66% in PCMC. Mastered the basic elements of science and mathematics."
  },
  {
    year: "2023 - 2027",
    title: "Engineering Student",
    company: "SIT Tumkur",
    desc: "Pursuing BE in Computer Science. Deepening knowledge in core CSE subjects and exploring the digital technics."
  },
  {
    year: "2025",
    title: "Event Volunteer",
    company: "College Fests",
    desc: "Volunteered in college-level events and technical fests, handling coordination and logistics."
  },
  {
    year: "Now → Next",
    title: "Current Goals",
    company: "Self-Improvement",
    desc: "Deepening DSA,OOP's and OS concept; steadily expanding AI/ML expertise toward impactful products."
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16 chakra-text-glow">Shinobi Journey</h2>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-naruto-orange to-transparent" />
          
          <div className="space-y-12">
            {journey.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-naruto-orange rounded-full -translate-x-1/2 chakra-glow z-10" />
                
                <div className="w-full md:w-1/2 pl-8 md:pl-0">
                  <div className={`p-6 bg-ninja-gray/50 border border-white/5 rounded-2xl backdrop-blur-sm hover:border-naruto-orange/30 transition-all ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <span className="text-naruto-orange font-bold text-sm mb-2 block">{item.year}</span>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <div className="text-chakra-blue text-xs font-bold uppercase mb-4">{item.company}</div>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
