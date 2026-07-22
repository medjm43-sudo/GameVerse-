import React, { useState } from 'react';
import { useGetGame, useListGames, useRecordPlay, getGetGameQueryKey } from '@workspace/api-client-react';
import { GamePlayer } from '@/components/GamePlayer';
import { GameCard } from '@/components/GameCard';
import { HorizontalGameRow } from '@/components/HorizontalGameRow';
import { Loader2, Heart, Play, Share2 } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

export default function GameDetail({ params }: { params: { id: string } }) {
  const gameId = parseInt(params.id);
  const [isPlaying, setIsPlaying] = useState(false);
  const queryClient = useQueryClient();

  const { data: game, isLoading } = useGetGame(gameId, {
    query: { enabled: !!gameId, queryKey: getGetGameQueryKey(gameId) }
  });

  const { data: allGames } = useListGames();
  const recordPlay = useRecordPlay();

  const handlePlayNow = () => {
    setIsPlaying(true);
    recordPlay.mutate({ gameId });
    
    // Also scroll smoothly to the player
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  if (isLoading) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
      </div>
    );
  }

  if (!game) {
    return <div className="p-12 text-center text-muted-foreground">Game not found</div>;
  }

  let parsedControls = null;
  if (game.controls) {
    try {
      parsedControls = JSON.parse(game.controls);
    } catch (e) {
      // invalid json
    }
  }

  const relatedGames = allGames?.filter(g => g.category === game.category && g.id !== game.id).slice(0, 10) || [];

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <div className="relative w-full min-h-[50vh] bg-black">
        {game.coverUrl && (
          <div className="absolute inset-0">
            <img 
              src={game.coverUrl} 
              alt={game.name} 
              className="w-full h-full object-cover opacity-30 blur-sm"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-24 pb-12">
          
          <AnimatePresence mode="wait">
            {isPlaying ? (
              <motion.div
                key="player"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-5xl mx-auto shadow-2xl shadow-primary/20 rounded-xl overflow-hidden"
              >
                <GamePlayer game={game} />
              </motion.div>
            ) : (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col md:flex-row gap-8 items-start"
              >
                {/* Cover Art */}
                <div className="w-64 md:w-80 shrink-0 rounded-xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/10">
                  {game.coverUrl ? (
                    <img src={game.coverUrl} alt={game.name} className="w-full aspect-[3/4] object-cover" />
                  ) : (
                    <div className="w-full aspect-[3/4] bg-muted flex items-center justify-center">
                      <span className="font-mono text-muted-foreground">NO COVER</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-secondary/20 text-secondary border border-secondary/30 rounded">
                      {game.platform}
                    </span>
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20 rounded backdrop-blur-md">
                      {game.category}
                    </span>
                  </div>
                  
                  <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                    {game.name}
                  </h1>

                  <div className="flex items-center gap-4 mb-8">
                    <button 
                      onClick={handlePlayNow}
                      className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(var(--primary),0.5)]"
                    >
                      <Play className="w-6 h-6 fill-current" />
                      Play Now
                    </button>
                    <button className="w-14 h-14 rounded-full bg-card/50 hover:bg-card border border-border/50 backdrop-blur-md flex items-center justify-center transition-colors text-muted-foreground hover:text-foreground">
                      <Heart className="w-6 h-6" />
                    </button>
                    <button className="w-14 h-14 rounded-full bg-card/50 hover:bg-card border border-border/50 backdrop-blur-md flex items-center justify-center transition-colors text-muted-foreground hover:text-foreground">
                      <Share2 className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="prose prose-invert max-w-3xl">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {game.description}
                    </p>
                  </div>
                  
                  {parsedControls && (
                    <div className="mt-8 p-6 rounded-xl bg-card/50 border border-border backdrop-blur-md max-w-2xl">
                      <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">Controls</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(parsedControls).map(([key, val]) => (
                          <div key={key} className="flex flex-col">
                            <span className="text-xs font-mono text-primary/80 mb-1">{key}</span>
                            <span className="text-sm font-medium">{String(val)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>

      {/* Related Games */}
      <div className="mt-12">
        <HorizontalGameRow title="More like this" games={relatedGames} />
      </div>
    </div>
  );
}
