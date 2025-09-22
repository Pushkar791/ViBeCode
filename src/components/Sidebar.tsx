import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Eye, 
  Shield, 
  TrendingUp, 
  FileText, 
  Mic, 
  User, 
  Settings,
  DollarSign,
  BarChart3,
  Newspaper
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChaosButton } from './ChaosButton';

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Bias Detection', href: '/analyze', icon: Shield },
  { name: 'Media Analysis', href: '/media', icon: Newspaper },
  { name: 'Trends', href: '/trends', icon: TrendingUp },
  { name: 'Budget Analyzer', href: '/budget', icon: FileText },
  { name: 'Startup Tracker', href: '/startups', icon: DollarSign },
  { name: 'Audio/Video', href: '/audio-video', icon: Mic },
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex h-full w-64 flex-col bg-gradient-card border-r border-border/50 backdrop-blur-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-border/30">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-primary shadow-glow-primary">
          <Eye className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Truth Lens
          </h1>
          <p className="text-xs text-muted-foreground">AI Bias Detection</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-gradient-primary text-primary-foreground shadow-glow-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Chaos Controls */}
      <div className="p-4 border-t border-border/30">
        <div className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">
          Fun Zone
        </div>
        <ChaosButton />
      </div>

      {/* User info */}
      <div className="p-4 border-t border-border/30">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-background/30">
          <div className="w-8 h-8 rounded-full bg-gradient-secondary flex items-center justify-center">
            <User className="w-4 h-4 text-accent-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Analyst</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
};