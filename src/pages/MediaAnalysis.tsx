import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { BiasGauge } from '@/components/BiasGauge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Newspaper, 
  Search, 
  Filter, 
  ExternalLink, 
  Clock, 
  TrendingUp,
  Bookmark,
  Share2,
  RefreshCw
} from 'lucide-react';

interface MediaItem {
  id: string;
  title: string;
  source: string;
  author: string;
  publishedAt: string;
  category: string;
  biasScore: number;
  biasLevel: 'low' | 'medium' | 'high';
  summary: string;
  url: string;
  imageUrl?: string;
  analysisDate: string;
}

const MediaAnalysis: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const mockMediaItems: MediaItem[] = [
    {
      id: '1',
      title: 'Market Volatility Continues to Challenge Investors Worldwide',
      source: 'Financial Times',
      author: 'Sarah Johnson',
      publishedAt: '2024-01-15T10:30:00Z',
      category: 'Finance',
      biasScore: 72,
      biasLevel: 'high',
      summary: 'Analysis reveals emotional language and one-sided perspective on market conditions without balanced expert opinions.',
      url: '#',
      imageUrl: '/api/placeholder/400/200',
      analysisDate: '2024-01-15T11:00:00Z'
    },
    {
      id: '2',
      title: 'New Health Study Shows Promising Results for Treatment',
      source: 'Health Today',
      author: 'Dr. Michael Chen',
      publishedAt: '2024-01-15T09:15:00Z',
      category: 'Health',
      biasScore: 34,
      biasLevel: 'low',
      summary: 'Well-balanced reporting with proper citations and acknowledgment of study limitations.',
      url: '#',
      imageUrl: '/api/placeholder/400/200',
      analysisDate: '2024-01-15T09:45:00Z'
    },
    {
      id: '3',
      title: 'Politicians Clash Over Infrastructure Bill in Heated Debate',
      source: 'News Central',
      author: 'Amanda Rodriguez',
      publishedAt: '2024-01-15T08:45:00Z',
      category: 'Politics',
      biasScore: 85,
      biasLevel: 'high',
      summary: 'Strong partisan language with loaded terms and lack of neutral context or opposing viewpoints.',
      url: '#',
      imageUrl: '/api/placeholder/400/200',
      analysisDate: '2024-01-15T09:15:00Z'
    },
    {
      id: '4',
      title: 'Tech Company Reports Q4 Earnings Beat Expectations',
      source: 'Tech Review',
      author: 'James Liu',
      publishedAt: '2024-01-15T07:30:00Z',
      category: 'Technology',
      biasScore: 28,
      biasLevel: 'low',
      summary: 'Factual reporting with appropriate context and balanced analysis of financial data.',
      url: '#',
      imageUrl: '/api/placeholder/400/200',
      analysisDate: '2024-01-15T08:00:00Z'
    },
    {
      id: '5',
      title: 'Climate Change Summit Reaches Controversial Agreement',
      source: 'Environmental News',
      author: 'Emma Thompson',
      publishedAt: '2024-01-14T16:20:00Z',
      category: 'Environment',
      biasScore: 58,
      biasLevel: 'medium',
      summary: 'Some bias detected in language choices and framing, but includes multiple perspectives.',
      url: '#',
      imageUrl: '/api/placeholder/400/200',
      analysisDate: '2024-01-14T17:00:00Z'
    }
  ];

  const categories = ['all', 'Politics', 'Finance', 'Health', 'Technology', 'Environment', 'Sports'];

  const filteredItems = mockMediaItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getBiasLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Media Analysis</h1>
          <p className="text-muted-foreground">Real-time bias detection across news sources</p>
        </div>
        <Button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="bg-gradient-primary hover:opacity-90"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh Feed
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles, sources, or authors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50 border-border/50"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40 bg-background/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media Grid */}
      <Tabs defaultValue="grid" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:w-96">
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>

        <TabsContent value="grid" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="group bg-gradient-card border-border/50 backdrop-blur-sm shadow-card hover:shadow-elegant transition-all duration-300 cursor-pointer">
                <div className="aspect-video bg-muted/30 rounded-t-lg overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Newspaper className="w-12 h-12 text-muted-foreground/50" />
                  </div>
                </div>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                      {item.title}
                    </h3>
                    <BiasGauge score={item.biasScore} size="sm" />
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">{item.source}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(item.publishedAt)}</span>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {item.summary}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      <Badge className={`text-xs ${getBiasLevelColor(item.biasLevel)}`}>
                        {item.biasLevel} bias
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4 mt-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card hover:shadow-elegant transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="w-32 h-24 bg-muted/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Newspaper className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <BiasGauge score={item.biasScore} size="sm" />
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="font-medium">{item.source}</span>
                      <span>•</span>
                      <span>{item.author}</span>
                      <span>•</span>
                      <Clock className="w-3 h-3" />
                      <span>{formatTimeAgo(item.publishedAt)}</span>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.summary}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                        <Badge className={`text-xs ${getBiasLevelColor(item.biasLevel)}`}>
                          {item.biasLevel} bias
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <Bookmark className="w-4 h-4 mr-1" />
                          Save
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MediaAnalysis;