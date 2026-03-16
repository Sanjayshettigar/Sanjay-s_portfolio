import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Target, Zap } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative bg-[#f4e4bc] text-ninja-dark p-8 md:p-12 rounded-sm scroll-texture shadow-2xl"
        >
          {/* Scroll Handles */}
          <div className="absolute left-0 right-0 -top-4 h-8 bg-[#8b4513] rounded-full shadow-md" />
          <div className="absolute left-0 right-0 -bottom-4 h-8 bg-[#8b4513] rounded-full shadow-md" />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
              <BookOpen className="w-8 h-8" /> Sanjay's Biography
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed font-medium">
              <p>
                I’m a third-year Computer Science student at Siddaganga Institute of Technology with a deep curiosity about how technology works beneath the surface. What began as simple curiosity about code has grown into a strong passion for backend development, artificial intelligence, and building systems that solve real-world problems.
              </p>
              <p>
                I enjoy exploring complex ideas, experimenting with new technologies, and turning concepts into practical solutions. My goal is to create software that is not only technically strong but also <span className="italic">meaningful and impactful</span>.
              </p>
              <p>
                Inspired by the <span className="font-bold text-naruto-orange">Will of Fire</span>, I continuously challenge myself to learn, build, and push the boundaries of what I can create.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-ninja-dark/5 p-6 rounded-lg border border-ninja-dark/10">
                <div className="flex items-center gap-2 mb-3 text-naruto-orange">
                  <Target className="w-5 h-5" />
                  <span className="font-bold uppercase text-xs tracking-widest">Education</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-bold">BE in Computer Science</p>
                    <p className="text-xs text-ninja-dark/70">SIT Tumkur (Current)</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold">1st & 2nd PU</p>
                    <p className="text-xs text-ninja-dark/70">Excellent PU College, Kundapura</p>
                  </div>
                </div>
              </div>
              <div className="bg-ninja-dark/5 p-6 rounded-lg border border-ninja-dark/10">
                <div className="flex items-center gap-2 mb-3 text-chakra-blue">
                  <Zap className="w-5 h-5" />
                  <span className="font-bold uppercase text-xs tracking-widest">Specialty</span>
                </div>
                <p className="text-sm font-bold">Django Backend & AI/ML Integration</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
