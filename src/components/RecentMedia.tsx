import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ExternalLink } from 'lucide-react';
import { BiasGauge } from './BiasGauge';

interface MediaItem {
  id: string;
  title: string;
  source: string;
  time: string;
  biasScore: number;
  category: string;
  url: string;
}

export const RecentMedia: React.FC = () => {
  const mockMediaItems: MediaItem[] = [
    {
      id: '1',
      title: 'Breaking: Market Volatility Continues to Shock Investors',
      source: 'Financial Times',
      time: '2 hours ago',
      biasScore: 72,
      category: 'Finance',
      url: '#'
    },
    {
      id: '2',
      title: 'New Study Reveals Surprising Health Benefits',
      source: 'Health Today',
      time: '4 hours ago',
      biasScore: 34,
      category: 'Health',
      url: '#'
    },
    {
      id: '3',
      title: 'Politicians Clash Over Controversial Policy',
      source: 'News Central',
      time: '6 hours ago',
      biasScore: 85,
      category: 'Politics',
      url: '#'
    },
    {
      id: '4',
      title: 'Tech Company Reports Steady Growth',
      source: 'Tech Review',
      time: '8 hours ago',
      biasScore: 28,
      category: 'Technology',
      url: '#'
    }
  ];

  const getBiasLevel = (score: number) => {
    if (score <= 30) return 'Low';
    if (score <= 60) return 'Medium';
    return 'High';
  };

  const getBiasColor = (score: number) => {
    if (score <= 30) return 'bg-success text-success-foreground';
    if (score <= 60) return 'bg-warning text-warning-foreground';
    return 'bg-destructive text-destructive-foreground';
  };

  return (
    <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-accent" />
          Recent Media Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockMediaItems.map((item) => (
          <div key={item.id} className="group p-4 rounded-lg bg-background/30 border border-border/30 hover:bg-background/50 hover:border-border/50 transition-all cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </h4>
                <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                  <span className="font-medium">{item.source}</span>
                  <span>•</span>
                  <span>{item.time}</span>
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <BiasGauge score={item.biasScore} size="sm" />
                  <Badge className={`mt-2 text-xs ${getBiasColor(item.biasScore)}`}>
                    {getBiasLevel(item.biasScore)} Bias
                  </Badge>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>
        ))}
        
        <div className="text-center pt-4">
          <button className="text-sm text-primary hover:text-accent transition-colors font-medium">
            View All Media Analysis →
          </button>
        </div>
      </CardContent>
    </Card>
  );
};