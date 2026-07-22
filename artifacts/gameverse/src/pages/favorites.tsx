import React from 'react';
import { useListFavorites } from '@workspace/api-client-react';
import { GameCard } from '@/components/GameCard';
import { Loader2, HeartCrack } from 'lucide-react';

export default function Favorites() {
  const { data: favorites, isLoading } = useListFavorites();

  if (isLoading) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
      </div>
    );
  }

  return (
    <div className="py-12 px-6 md:px-12 pb-24 max-w-[2000px] mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-black tracking-tight text-foreground mb-2">My Favorites</h1>
        <p className="text-muted-foreground">Games you've marked as favorites.</p>
      </div>

      {favorites && favorites.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {favorites.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center text-center border border-border border-dashed rounded-xl bg-muted/10">
          <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mb-6">
            <HeartCrack className="w-10 h-10 text-muted-foreground/50" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2">No favorites yet</h3>
          <p className="text-muted-foreground max-w-sm">
            When you find a game you love, click the heart icon on its card to save it here for quick access later.
          </p>
        </div>
      )}
    </div>
  );
}
