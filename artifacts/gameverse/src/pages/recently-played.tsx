import React from 'react';
import { useListRecentlyPlayed } from '@workspace/api-client-react';
import { GameCard } from '@/components/GameCard';
import { Loader2, Clock, Play } from 'lucide-react';
import { Link } from 'wouter';
import { formatDistanceToNow } from 'date-fns';

export default function RecentlyPlayed() {
  const { data: recent, isLoading } = useListRecentlyPlayed();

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
        <h1 className="text-4xl font-black tracking-tight text-foreground mb-2">Recently Played</h1>
        <p className="text-muted-foreground">Jump right back into your last session.</p>
      </div>

      {recent && recent.length > 0 ? (
        <div className="space-y-4">
          {recent.map((entry) => (
            <div key={`${entry.gameId}-${entry.playedAt}`} className="group flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-colors">
              <div className="w-full sm:w-48 aspect-video shrink-0 rounded-lg overflow-hidden relative">
                {entry.game.coverUrl ? (
                  <img src={entry.game.coverUrl} alt={entry.game.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <span className="font-mono text-xs text-muted-foreground">NO COVER</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="w-8 h-8 text-primary fill-current" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">
                    Played {formatDistanceToNow(new Date(entry.playedAt), { addSuffix: true })}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2 truncate group-hover:text-primary transition-colors">
                  {entry.game.name}
                </h3>
                <div className="flex gap-2">
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-secondary/20 text-secondary border border-secondary/30 rounded">
                    {entry.game.platform}
                  </span>
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-muted text-muted-foreground border border-border rounded">
                    {entry.game.category}
                  </span>
                </div>
              </div>

              <div className="shrink-0 w-full sm:w-auto">
                <Link 
                  href={`/games/${entry.game.id}`}
                  className="flex w-full sm:w-auto items-center justify-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground px-6 py-3 rounded-full font-bold transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Play Again
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center text-center border border-border border-dashed rounded-xl bg-muted/10">
          <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mb-6">
            <Clock className="w-10 h-10 text-muted-foreground/50" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2">No play history</h3>
          <p className="text-muted-foreground max-w-sm">
            Games you play will appear here so you can easily resume them later.
          </p>
        </div>
      )}
    </div>
  );
}
