import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { AppShell } from '@/components/AppShell';
import Home from '@/pages/home';
import AllGames from '@/pages/games';
import GameDetail from '@/pages/game-detail';
import Favorites from '@/pages/favorites';
import RecentlyPlayed from '@/pages/recently-played';
import Categories from '@/pages/categories';
import Settings from '@/pages/settings';
import About from '@/pages/about';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <AppShell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/games" component={AllGames} />
        <Route path="/games/:id" component={GameDetail} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/recently-played" component={RecentlyPlayed} />
        <Route path="/categories" component={Categories} />
        <Route path="/settings" component={Settings} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </AppShell>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
