import React, { useState } from 'react';
import { useListGames, useListCategories } from '@workspace/api-client-react';
import { GameCard } from '@/components/GameCard';
import { Loader2, Search } from 'lucide-react';
import { useLocation } from 'wouter';

export default function AllGames() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const { data: games, isLoading: loadingGames } = useListGames();
  const { data: categories, isLoading: loadingCats } = useListCategories();

  if (loadingGames || loadingCats) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground animate-pulse font-mono tracking-widest">LOADING INDEX...</p>
      </div>
    );
  }

  const filteredGames = games?.filter(game => {
    const matchesCategory = activeCategory === 'all' || game.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase()) || game.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }) || [];

  const cats = [{ name: 'All Games', value: 'all' }, ...(categories?.map(c => ({ name: c.name, value: c.name.toLowerCase() })) || [])];

  return (
    <div className="py-8 px-6 md:px-12 pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-foreground mb-2">All Games</h1>
          <p className="text-muted-foreground">Browse the entire GameVerse catalog.</p>
        </div>
        
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-card border border-border rounded-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground shadow-sm"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 mb-8">
        {cats.map(cat => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeCategory === cat.value 
                ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)]' 
                : 'bg-card text-muted-foreground border border-border hover:bg-muted hover:text-foreground'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filteredGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center border border-border border-dashed rounded-xl bg-muted/10">
          <p className="text-xl font-medium text-muted-foreground mb-2">No games found</p>
          <p className="text-sm text-muted-foreground/70">Try adjusting your filters or search query.</p>
        </div>
      )}
    </div>
  );
}
