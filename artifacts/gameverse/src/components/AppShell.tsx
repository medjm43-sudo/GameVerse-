import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, Search, Home, Gamepad2, Heart, Clock, Grid, Settings, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [location] = useLocation();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/games', icon: Gamepad2, label: 'All Games' },
    { href: '/favorites', icon: Heart, label: 'Favorites' },
    { href: '/recently-played', icon: Clock, label: 'Recently Played' },
    { href: '/categories', icon: Grid, label: 'Categories' },
    { href: '/settings', icon: Settings, label: 'Settings' },
    { href: '/about', icon: Info, label: 'About' },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="flex items-center justify-between px-4 h-16 max-w-[2000px] mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="p-2 -ml-2 rounded-full hover:bg-muted/50 transition-colors"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6 text-foreground" />
            </button>
            <Link href="/" className="flex items-center gap-2" onClick={closeSidebar}>
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:block">
                GAME<span className="text-primary">VERSE</span>
              </span>
            </Link>
          </div>
          
          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search games..."
                className="w-full bg-muted/30 border border-border rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center border border-secondary/30 text-secondary-foreground font-mono text-sm font-bold">
              P1
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={closeSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-card border-r border-border shadow-2xl flex flex-col"
          >
            <div className="p-4 flex items-center justify-between border-b border-border">
              <Link href="/" className="flex items-center gap-2" onClick={closeSidebar}>
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl tracking-tight">
                  GAME<span className="text-primary">VERSE</span>
                </span>
              </Link>
              <button
                onClick={closeSidebar}
                className="p-2 rounded-full hover:bg-muted/50 transition-colors"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
              {navItems.map((item) => {
                const isActive = location === item.href || (item.href !== '/' && location.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeSidebar}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-border/50 text-xs text-muted-foreground font-mono">
              v1.0.0-rc1
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 max-w-[2000px] mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
