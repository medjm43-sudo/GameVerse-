import React, { useRef } from 'react';
import { Game } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { GameCard } from './GameCard';

interface HorizontalGameRowProps {
  title: string;
  games: Game[];
  category?: string;
  viewAllLink?: string;
}

export function HorizontalGameRow({ title, games, viewAllLink }: HorizontalGameRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.clientWidth * 0.8;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (!games || games.length === 0) return null;

  return (
    <section className="py-4 md:py-8 relative group">
      <div className="px-3 md:px-12 mb-3 flex items-end justify-between">
        <h2 className="text-lg md:text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
          {title}
        </h2>
        {viewAllLink && (
          <Link href={viewAllLink} className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1 transition-colors shrink-0">
            See All <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-24 bg-gradient-to-r from-background to-transparent z-10 flex items-center justify-start pl-2 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
        >
          <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white">
            <ChevronLeft className="w-5 h-5" />
          </div>
        </button>

        <div 
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-3 md:px-12 pb-3 snap-x snap-mandatory"
        >
          {games.map(game => (
            <div key={game.id} className="w-[140px] sm:w-[200px] md:w-[240px] snap-start shrink-0">
              <GameCard game={game} aspectRatio="portrait" />
            </div>
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-24 bg-gradient-to-l from-background to-transparent z-10 flex items-center justify-end pr-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white">
            <ChevronRight className="w-5 h-5" />
          </div>
        </button>
      </div>
    </section>
  );
}
