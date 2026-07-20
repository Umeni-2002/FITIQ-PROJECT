import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Navigation } from './components/Navigation';
import { ChatPage } from './pages/ChatPage';
import { GeneratePage } from './pages/GeneratePage';

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans selection:bg-white/20 selection:text-white">
      <Navigation />
      <main className="flex-1 flex flex-col relative w-full mx-auto p-4 md:p-6 md:max-w-4xl overflow-hidden">
        <Switch>
          <Route path="/" component={ChatPage} />
          <Route path="/generate" component={GeneratePage} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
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
