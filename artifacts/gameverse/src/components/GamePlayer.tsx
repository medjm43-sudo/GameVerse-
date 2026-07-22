import React, { useRef, useState } from 'react';
import { Game } from '@workspace/api-client-react';
import { Maximize2, Minimize2, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface GamePlayerProps {
  game: Game;
}

export function GamePlayer({ game }: GamePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Listen to fullscreen changes
  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const isComingSoon = !game.gameUrl;

  return (
    <div 
      ref={containerRef} 
      className={`relative bg-black border border-border/50 rounded-xl overflow-hidden shadow-2xl ${isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none' : 'aspect-video w-full'}`}
    >
      {isComingSoon ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/20">
          <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-secondary" />
          </div>
          <h3 className="text-2xl font-bold font-mono tracking-tight text-foreground">COMING SOON</h3>
          <p className="text-muted-foreground mt-2">This game is not available yet.</p>
        </div>
      ) : (
        <>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          )}
          <iframe
            src={game.gameUrl!}
            title={game.name}
            className="w-full h-full border-none"
            onLoad={() => setIsLoading(false)}
            sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
            allow="fullscreen; autoplay; gamepad; pointer-lock"
          />
          <button
            onClick={toggleFullscreen}
            className="absolute bottom-4 right-4 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white/70 hover:text-white backdrop-blur-md transition-colors z-20 group"
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            ) : (
              <Maximize2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            )}
          </button>
        </>
      )}
    </div>
  );
}
