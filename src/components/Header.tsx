import React from 'react';
import { Eye, Shield, TrendingUp } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-primary shadow-glow-primary">
            <Eye className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Truth Lens
            </h1>
            <p className="text-xs text-muted-foreground">
              AI-Powered Bias Detection
            </p>
          </div>
        </div>

        <nav className="flex items-center space-x-6">
          <button className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
            <Shield className="w-4 h-4" />
            <span>Analyze</span>
          </button>
          <button className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <TrendingUp className="w-4 h-4" />
            <span>Trends</span>
          </button>
          <button className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
};