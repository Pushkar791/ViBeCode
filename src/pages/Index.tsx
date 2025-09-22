import React from 'react';
import { Header } from '@/components/Header';
import { BiasAnalyzer } from '@/components/BiasAnalyzer';
import { RecentMedia } from '@/components/RecentMedia';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Truth Lens
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Advanced AI-powered platform for detecting bias, manipulation, and misinformation in media content.
            Get real-time analysis with detailed explanations and neutral alternatives.
          </p>
        </div>

        {/* Main Analysis Section */}
        <div className="mb-12">
          <BiasAnalyzer />
        </div>

        {/* Recent Media Section */}
        <RecentMedia />
      </main>
    </div>
  );
};

export default Index;
