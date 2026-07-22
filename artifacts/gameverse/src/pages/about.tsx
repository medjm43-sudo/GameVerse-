import React from 'react';
import { Gamepad2, Github, Twitter, Globe, Heart } from 'lucide-react';
import { useGetPlatformStats } from '@workspace/api-client-react';

export default function About() {
  const { data: stats } = useGetPlatformStats();

  return (
    <div className="py-12 px-6 md:px-12 pb-24 max-w-4xl mx-auto">
      <div className="mb-16 text-center">
        <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(var(--primary),0.3)]">
          <Gamepad2 className="w-12 h-12 text-primary-foreground" />
        </div>
        <h1 className="text-5xl font-black tracking-tight text-foreground mb-4">
          GAME<span className="text-primary">VERSE</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A premium sanctuary for browser-based gaming. High-performance emulation and web-native titles in one unified experience.
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-card border border-border/50 p-6 rounded-2xl text-center">
            <div className="text-4xl font-black text-white mb-2">{stats.totalGames}</div>
            <div className="text-sm font-bold tracking-wider text-muted-foreground uppercase">Titles Available</div>
          </div>
          <div className="bg-card border border-border/50 p-6 rounded-2xl text-center">
            <div className="text-4xl font-black text-primary mb-2">{(stats.totalPlays / 1000).toFixed(1)}k+</div>
            <div className="text-sm font-bold tracking-wider text-muted-foreground uppercase">Sessions Played</div>
          </div>
          <div className="bg-card border border-border/50 p-6 rounded-2xl text-center">
            <div className="text-4xl font-black text-secondary mb-2">{stats.totalFavorites}</div>
            <div className="text-sm font-bold tracking-wider text-muted-foreground uppercase">Favorited Games</div>
          </div>
        </div>
      )}

      <div className="prose prose-invert max-w-none mb-16">
        <h2 className="text-2xl font-bold">The Vision</h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          GameVerse was built on the belief that web gaming shouldn't mean compromising on experience. We've brought the premium feel of console storefronts to the browser. Deep blacks, crisp art, smooth motion. This is the place you open at midnight and lose hours in.
        </p>
        <p className="text-muted-foreground text-lg leading-relaxed mt-4">
          Supporting HTML5, WebGL, WebAssembly, and high-performance emulation for retro consoles directly in your browser. No downloads, no installations, just pure play.
        </p>
      </div>

      <div className="flex justify-center gap-6 pb-12 border-b border-border/50">
        <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
          <Github className="w-5 h-5" /> GitHub
        </a>
        <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
          <Twitter className="w-5 h-5" /> Twitter
        </a>
        <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
          <Globe className="w-5 h-5" /> Website
        </a>
      </div>
      
      <div className="text-center pt-12 text-muted-foreground flex items-center justify-center gap-2">
        Made with <Heart className="w-4 h-4 text-secondary fill-current" /> by the GameVerse Team
      </div>
    </div>
  );
}
