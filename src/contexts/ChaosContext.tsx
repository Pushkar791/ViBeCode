import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ChaosBackground = 
  | 'default'
  | 'matrix'
  | 'neon-grid'
  | 'rainbow-waves'
  | 'glitch'
  | 'particles'
  | 'geometric'
  | 'psychedelic'
  | 'cyber-punk'
  | 'aurora'
  | 'digital-rain'
  | 'fractal'
  | 'plasma'
  | 'vaporwave'
  | 'retro-synthwave';

interface ChaosContextType {
  currentBackground: ChaosBackground;
  setBackground: (background: ChaosBackground) => void;
  randomizeBackground: () => void;
  isAnimating: boolean;
  setIsAnimating: (animating: boolean) => void;
}

const ChaosContext = createContext<ChaosContextType | undefined>(undefined);

const chaosBackgrounds: ChaosBackground[] = [
  'matrix',
  'neon-grid',
  'rainbow-waves',
  'glitch',
  'particles',
  'geometric',
  'psychedelic',
  'cyber-punk',
  'aurora',
  'digital-rain',
  'fractal',
  'plasma',
  'vaporwave',
  'retro-synthwave'
];

export const ChaosProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentBackground, setCurrentBackground] = useState<ChaosBackground>('default');
  const [isAnimating, setIsAnimating] = useState(false);

  const setBackground = (background: ChaosBackground) => {
    setCurrentBackground(background);
  };

  const randomizeBackground = () => {
    const randomIndex = Math.floor(Math.random() * chaosBackgrounds.length);
    const newBackground = chaosBackgrounds[randomIndex];
    setCurrentBackground(newBackground);
    
    // Trigger animation effect
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <ChaosContext.Provider value={{
      currentBackground,
      setBackground,
      randomizeBackground,
      isAnimating,
      setIsAnimating
    }}>
      {children}
    </ChaosContext.Provider>
  );
};

export const useChaos = () => {
  const context = useContext(ChaosContext);
  if (context === undefined) {
    throw new Error('useChaos must be used within a ChaosProvider');
  }
  return context;
};