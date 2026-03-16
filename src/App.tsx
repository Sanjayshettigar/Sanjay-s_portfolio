import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { MusicPlayer } from './components/MusicPlayer';
import { NinjaTools } from './components/NinjaTools';
import { JutsuVisuals } from './components/JutsuVisuals';
import { Resume } from './components/Resume';
import { SmokeEffect, EmberParticles } from './components/BackgroundEffects';
import { AnimatePresence } from 'motion/react';
import { Github, Linkedin, Instagram } from 'lucide-react';

export default function App() {
  const [isSharingan, setIsSharingan] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const handleJutsu = (e: any) => {
      if (e.detail === 'sharingan') {
        setIsSharingan(true);
        setTimeout(() => setIsSharingan(false), 10000);
      }
    };
    window.addEventListener('jutsu-activated', handleJutsu);
    return () => window.removeEventListener('jutsu-activated', handleJutsu);
  }, []);

  useEffect(() => {
    // Custom cursor effect - simple shuriken follower
    const cursor = document.createElement('div');
    cursor.className = 'fixed w-8 h-8 pointer-events-none z-[9999] transition-transform duration-100 mix-blend-difference hidden md:block';
    cursor.innerHTML = `
      <svg viewBox="0 0 100 100" fill="#ff7a00" class="w-full h-full animate-spin cursor-svg" style="animation-duration: 0.5s; filter: drop-shadow(0 0 8px #ff7a00) drop-shadow(0 0 2px #fff)">
        <path d="M50 0 L62 38 L100 50 L62 62 L50 100 L38 62 L0 50 L38 38 Z" />
        <circle cx="50" cy="50" r="12" fill="#0a0a0a" />
      </svg>
    `;
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX - 16}px`;
      cursor.style.top = `${e.clientY - 16}px`;
      
      // Create trail
      if (Math.random() > 0.8) {
        const trail = document.createElement('div');
        trail.className = 'fixed w-2 h-2 bg-naruto-orange/30 rounded-full pointer-events-none z-[9998] blur-sm';
        trail.style.left = `${e.clientX - 4}px`;
        trail.style.top = `${e.clientY - 4}px`;
        document.body.appendChild(trail);
        setTimeout(() => {
          trail.style.transform = 'scale(0)';
          trail.style.opacity = '0';
          setTimeout(() => document.body.removeChild(trail), 500);
        }, 100);
      }
    };

    const handleMouseDown = () => {
      cursor.style.transform = 'scale(1.5)';
      const svg = cursor.querySelector('.cursor-svg') as HTMLElement;
      if (svg) {
        svg.style.filter = 'drop-shadow(0 0 20px #ff7a00) drop-shadow(0 0 5px #fff)';
        svg.style.animationDuration = '0.1s';
      }
    };

    const handleMouseUp = () => {
      cursor.style.transform = 'scale(1)';
      const svg = cursor.querySelector('.cursor-svg') as HTMLElement;
      if (svg) {
        svg.style.filter = 'drop-shadow(0 0 8px #ff7a00) drop-shadow(0 0 2px #fff)';
        svg.style.animationDuration = '0.5s';
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeChild(cursor);
    };
  }, []);

  return (
    <div className={`relative min-h-screen bg-ninja-dark selection:bg-naruto-orange/30 transition-all duration-1000 ${isSharingan ? 'saturate-[1.5] contrast-[1.2] brightness-[0.9]' : ''}`}>
      <Navbar onOpenResume={() => setShowResume(true)} />
      <SmokeEffect />
      <EmberParticles />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <MusicPlayer />
      <NinjaTools />
      <JutsuVisuals />

      <AnimatePresence>
        {showResume && <Resume onClose={() => setShowResume(false)} />}
      </AnimatePresence>

      <footer className="py-12 px-6 border-t border-white/5 bg-black/50 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-gray-500">
            © 2026 Sanjay Shettigar. Built with the Will of Fire.
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
              <a 
                href="https://github.com/Sanjayshettigar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-naruto-orange hover:bg-white/10 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/sanjayshettigar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-naruto-orange hover:bg-white/10 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/sanjay_shettigar24?igsh=ano5ZGp6cDFkcW1h" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-naruto-orange hover:bg-white/10 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="h-4 w-[1px] bg-white/10 hidden md:block" />
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-naruto-orange transition-colors">Privacy Scroll</a>
              <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-naruto-orange transition-colors">Village Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
