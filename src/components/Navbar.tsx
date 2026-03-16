import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Twitter, Linkedin } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [chakra, setChakra] = useState(0);
  const [rank, setRank] = useState('Genin');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setScrolled(window.scrollY > 50);
      setChakra(scrollPercent);
      
      if (scrollPercent > 90) setRank('Hokage');
      else if (scrollPercent > 60) setRank('Jonin');
      else if (scrollPercent > 30) setRank('Chunin');
      else setRank('Genin');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Missions', href: '#projects' },
    { name: 'Journey', href: '#experience' },
    { name: 'Summon', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-ninja-dark/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      {/* Chakra Meter */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-blue-400 shadow-[0_0_10px_#60a5fa]" style={{ width: `${chakra}%` }} />
      
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <motion.a 
            href="#"
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-display font-black tracking-tighter flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-naruto-orange rounded-full flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-full" />
            </div>
            SANJAY<span className="text-naruto-orange">DEV</span>
          </motion.a>
          
          <motion.div 
            key={rank}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full"
          >
            <div className={`w-2 h-2 rounded-full ${rank === 'Hokage' ? 'bg-red-500 animate-pulse' : 'bg-naruto-orange'}`} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{rank}</span>
          </motion.div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-naruto-orange transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenResume}
            className="text-sm font-bold uppercase tracking-widest text-naruto-orange hover:text-white transition-colors border border-naruto-orange/30 px-4 py-2 rounded-full hover:bg-naruto-orange transition-all"
          >
            Resume
          </button>
          <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
            <a href="https://github.com/Sanjayshettigar" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            </a>
            <a href="https://www.linkedin.com/in/sanjay-shettigar-5673982b5/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-ninja-gray border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-bold uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="text-xl font-bold uppercase tracking-widest text-naruto-orange text-left"
              >
                Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
