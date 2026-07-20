import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';

export function Navigation() {
  const [location] = useLocation();

  const tabs = [
    { id: '/', label: 'Chat' },
    { id: '/generate', label: 'Generator' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/80 border-b border-white/[0.08] pt-4 pb-4 px-6 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
          <span className="text-black font-display font-bold text-lg tracking-tighter">IQ</span>
        </div>
        <span className="font-display font-bold text-xl tracking-tight hidden sm:inline-block">FitIQ</span>
      </div>
      
      <div className="flex items-center p-1 bg-white/[0.03] border border-white/[0.08] rounded-full">
        {tabs.map((tab) => {
          const isActive = location === tab.id;
          return (
            <Link key={tab.id} href={tab.id} className={`relative px-5 py-1.5 rounded-full text-sm font-medium transition-colors ${isActive ? 'text-black' : 'text-secondary hover:text-white'}`}>
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
