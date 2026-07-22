import React from 'react';
import { useListCategories } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Loader2 } from 'lucide-react';

export default function Categories() {
  const { data: categories, isLoading } = useListCategories();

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
        <h1 className="text-4xl font-black tracking-tight text-foreground mb-2">Categories</h1>
        <p className="text-muted-foreground">Explore games by genre and platform.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories?.map((cat) => (
          <Link
            key={cat.name}
            href={`/games?category=${encodeURIComponent(cat.name)}`}
            className="group relative h-48 rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all hover:scale-[1.02] shadow-xl hover:shadow-primary/20"
          >
            {cat.coverUrl ? (
              <img 
                src={cat.coverUrl} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity" 
              />
            ) : (
              <div className="absolute inset-0 bg-muted/30" />
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-2xl font-black text-white group-hover:text-primary transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm font-mono text-muted-foreground mt-1">
                {cat.gameCount} {cat.gameCount === 1 ? 'GAME' : 'GAMES'}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
