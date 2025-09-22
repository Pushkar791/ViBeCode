import React from 'react';
import { useChaos } from '@/contexts/ChaosContext';
import { cn } from '@/lib/utils';

const getBackgroundClass = (background: string) => {
  const classMap: Record<string, string> = {
    'default': 'bg-gradient-background',
    'matrix': 'chaos-bg-matrix',
    'neon-grid': 'chaos-bg-neon-grid',
    'rainbow-waves': 'chaos-bg-rainbow-waves',
    'glitch': 'chaos-bg-glitch',
    'particles': 'chaos-bg-particles',
    'geometric': 'chaos-bg-geometric',
    'psychedelic': 'chaos-bg-psychedelic',
    'cyber-punk': 'chaos-bg-cyber-punk',
    'aurora': 'chaos-bg-aurora',
    'digital-rain': 'chaos-bg-digital-rain',
    'fractal': 'chaos-bg-fractal',
    'plasma': 'chaos-bg-plasma',
    'vaporwave': 'chaos-bg-vaporwave',
    'retro-synthwave': 'chaos-bg-retro-synthwave'
  };
  
  return classMap[background] || 'bg-gradient-background';
};

interface ChaosBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export const ChaosBackground: React.FC<ChaosBackgroundProps> = ({ children, className }) => {
  const { currentBackground, isAnimating } = useChaos();
  
  return (
    <div className={cn(
      'transition-all duration-1000 ease-in-out',
      getBackgroundClass(currentBackground),
      isAnimating && 'animate-pulse',
      className
    )}>
      {children}
    </div>
  );
};