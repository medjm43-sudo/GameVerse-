import React, { useState, useEffect } from 'react';
import { Game } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeroSliderProps {
  games: Game[];
}

export function HeroSlider({ games }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!games || games.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((current) => (current + 1) % games.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [games]);

  if (!games || games.length === 0) return null;

  const nextSlide = () => setCurrentIndex((current) => (current + 1) % games.length);
  const prevSlide = () => setCurrentIndex((current) => (current - 1 + games.length) % games.length);

  const game = games[currentIndex];

  return (
    <div className="relative w-full h-[60vh] min-h-[400px] max-h-[600px] bg-black overflow-hidden group">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {game.coverUrl && (
            <img 
              src={game.coverUrl} 
              alt={game.name} 
              className="w-full h-full object-cover object-top opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-[2000px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-primary/20 text-primary border border-primary/30 rounded">
                    Featured
                  </span>
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 rounded backdrop-blur-md">
                    {game.category}
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tight">
                  {game.name}
                </h1>
                
                <p className="text-lg text-white/70 mb-8 line-clamp-2 max-w-xl">
                  {game.description}
                </p>
                
                <div className="flex items-center gap-4">
                  <Link 
                    href={`/games/${game.id}`}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(var(--primary),0.4)]"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Play Now
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 hover:bg-black/80 text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 hover:bg-black/80 text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {games.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentIndex ? 'w-8 bg-primary' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
