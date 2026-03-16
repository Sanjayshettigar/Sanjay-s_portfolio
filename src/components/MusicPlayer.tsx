import React, { useState, useRef, useEffect } from 'react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // Set volume to 30% for smooth background play
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Playback failed:", err));
      }
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3 bg-black/60 backdrop-blur-md border border-naruto-orange/30 p-2 pr-4 rounded-full shadow-lg"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isPlaying ? 'bg-naruto-orange text-white' : 'bg-white/10 text-gray-400'}`}
        >
          {isPlaying ? <Volume2 className="w-5 h-5" /> : <Music className="w-5 h-5" />}
        </motion.button>
        
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-widest text-naruto-orange">Now Playing</span>
          <span className="text-xs font-medium text-white truncate max-w-[120px]">Shinobi Track</span>
        </div>

        {isPlaying && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMute}
            className="ml-2 p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </motion.button>
        )}

        {/* Hidden Audio Player */}
        <audio
          ref={audioRef}
          src="/videoplayback.m4a"
          loop
          className="hidden"
        />

        {isPlaying && (
          <div className="flex gap-1 ml-2">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                animate={{ height: [4, 12, 4] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                className="w-0.5 bg-naruto-orange rounded-full"
              />
            ))}
          </div>
        )}
      </motion.div>
      
      {!isPlaying && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute -top-12 left-0 bg-naruto-orange text-white text-[10px] font-bold px-3 py-1 rounded-md whitespace-nowrap"
        >
          Summon Music?
          <div className="absolute -bottom-1 left-4 w-2 h-2 bg-naruto-orange rotate-45" />
        </motion.div>
      )}
    </div>
  );
};
