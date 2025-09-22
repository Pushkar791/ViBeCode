import React, { useState } from 'react';
import { Zap, Shuffle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useChaos } from '@/contexts/ChaosContext';
import { cn } from '@/lib/utils';

export const ChaosButton: React.FC = () => {
  const { randomizeBackground, setBackground, currentBackground, isAnimating } = useChaos();
  const [isPressed, setIsPressed] = useState(false);

  const handleChaos = () => {
    setIsPressed(true);
    randomizeBackground();
    
    // Add some visual feedback
    setTimeout(() => setIsPressed(false), 300);
    
    // Optional: Add screen shake effect
    document.body.style.animation = 'chaos-shake 0.3s ease-in-out';
    setTimeout(() => {
      document.body.style.animation = '';
    }, 300);
  };

  const handleReset = () => {
    setBackground('default');
  };

  return (
    <div className="flex flex-col gap-2">
      <Button
        onClick={handleChaos}
        className={cn(
          'relative group overflow-hidden bg-gradient-to-r from-red-500 via-yellow-500 to-purple-600',
          'hover:from-purple-600 hover:via-red-500 hover:to-yellow-500',
          'transition-all duration-300 transform',
          isPressed && 'scale-95',
          isAnimating && 'animate-pulse',
          'shadow-lg hover:shadow-2xl'
        )}
        size="sm"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        <Zap className={cn(
          "w-4 h-4 mr-2 transition-transform duration-200",
          isPressed && "rotate-12 scale-110"
        )} />
        <span className="relative z-10 font-bold">CHAOS!</span>
      </Button>
      
      {currentBackground !== 'default' && (
        <Button
          onClick={handleReset}
          variant="outline"
          size="sm"
          className="group hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <RotateCcw className="w-4 h-4 mr-2 group-hover:rotate-180 transition-transform duration-300" />
          Reset
        </Button>
      )}
      
      <div className="text-xs text-muted-foreground text-center mt-1 capitalize">
        {currentBackground.replace('-', ' ')}
      </div>
    </div>
  );
};