import React from 'react';
import { Link } from 'wouter';
import { Game } from '@workspace/api-client-react';
import { Heart, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAddFavorite, useRemoveFavorite, useListFavorites, getListFavoritesQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';

interface GameCardProps {
  game: Game;
  aspectRatio?: 'portrait' | 'landscape';
}

export function GameCard({ game, aspectRatio = 'portrait' }: GameCardProps) {
  const queryClient = useQueryClient();
  const { data: favorites } = useListFavorites();
  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();

  const isFavorite = favorites?.some((f) => f.id === game.id) ?? false;

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Optimistic update
    queryClient.setQueryData(getListFavoritesQueryKey(), (old: Game[] | undefined) => {
      if (!old) return old;
      if (isFavorite) {
        return old.filter((f) => f.id !== game.id);
      } else {
        return [...old, game];
      }
    });

    if (isFavorite) {
      removeFavorite.mutate({ gameId: game.id });
    } else {
      addFavorite.mutate({ gameId: game.id });
    }
  };

  const ratioClass = aspectRatio === 'portrait' ? 'aspect-[3/4]' : 'aspect-video';

  return (
    <Link href={`/games/${game.id}`} className="group relative block rounded-xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-colors">
      <div className={`w-full relative bg-muted ${ratioClass} overflow-hidden`}>
        {game.coverUrl ? (
          <img 
            src={game.coverUrl} 
            alt={game.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted-foreground/10">
            <span className="font-mono text-xs text-muted-foreground">NO COVER</span>
          </div>
        )}
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        {/* Top Badges */}
        <div className="absolute top-2 left-2 flex gap-2">
          <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md rounded border border-white/10">
            {game.platform}
          </span>
        </div>

        {/* Favorite Button */}
        <button 
          onClick={toggleFavorite}
          className="absolute top-2 right-2 p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/80 transition-colors z-10"
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-primary text-primary' : 'text-white/80'}`} />
        </button>

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-90 group-hover:scale-100">
          <div className="w-14 h-14 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center shadow-[0_0_30px_rgba(var(--primary),0.5)]">
            <Play className="w-6 h-6 ml-1 fill-current" />
          </div>
        </div>
      </div>

      <div className="p-3">
        <h3 className="font-bold text-base text-foreground truncate group-hover:text-primary transition-colors">
          {game.name}
        </h3>
        <p className="text-xs text-muted-foreground mt-1 truncate">
          {game.category}
        </p>
      </div>
    </Link>
  );
}
