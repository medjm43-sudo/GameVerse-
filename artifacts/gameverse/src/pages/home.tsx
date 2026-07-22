import React from 'react';
import { useListGames, useListCategories } from '@workspace/api-client-react';
import { HorizontalGameRow } from '@/components/HorizontalGameRow';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { data: allGames, isLoading: loadingAll } = useListGames();
  const { data: categories } = useListCategories();

  if (loadingAll) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground animate-pulse font-mono tracking-widest">LOADING CORE...</p>
      </div>
    );
  }

  // Pre-process rows
  const getCategoryGames = (catName: string) => 
    allGames?.filter(g => g.category.toLowerCase() === catName.toLowerCase()) || [];

  return (
    <div className="pb-24 pt-2">
      <div className="space-y-2">
        <HorizontalGameRow 
          title="Trending Now" 
          games={allGames?.slice(0, 10) || []} 
          viewAllLink="/games" 
        />

        {categories?.filter(c => c.gameCount > 0).map(cat => {
          const catGames = getCategoryGames(cat.name);
          if (catGames.length === 0) return null;
          return (
            <HorizontalGameRow 
              key={cat.name}
              title={cat.name} 
              games={catGames} 
              viewAllLink={`/games?category=${encodeURIComponent(cat.name)}`} 
            />
          );
        })}
      </div>
    </div>
  );
}
