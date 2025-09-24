import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { BiasGauge } from '@/components/BiasGauge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Newspaper, 
  Search, 
  Filter, 
  ExternalLink, 
  Clock, 
  TrendingUp,
  Bookmark,
  Share2,
  RefreshCw,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { newsApiService, NewsArticle } from '../services/newsApi';
import { analyzeMultipleArticles } from '../utils/biasAnalysis';

interface AnalyzedMediaItem extends NewsArticle {
  biasScore: number;
  biasLevel: 'Low' | 'Moderate' | 'High';
  summary: string;
  category: string;
  analysisDate: string;
  politicalLean: 'Left' | 'Center' | 'Right' | 'Neutral';
  biasIndicators: string[];
}

const MediaAnalysis: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [articles, setArticles] = useState<AnalyzedMediaItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Load news articles and analyze them
  const loadNewsArticles = async () => {
    try {
      setError(null);
      setIsLoading(true);
      
      // Fetch diverse news from multiple sources
      const newsArticles = await newsApiService.getDiverseNews();
      
      if (newsArticles.length === 0) {
        setError('No articles found. This might be due to API rate limits or network issues.');
        return;
      }
      
      // Analyze articles for bias
      const { analyzedArticles } = analyzeMultipleArticles(newsArticles);
      
      // Transform to match our interface
      const transformedArticles: AnalyzedMediaItem[] = analyzedArticles.map(article => ({
        ...article,
        biasScore: Math.round(article.biasAnalysis.biasScore * 100),
        biasLevel: article.biasAnalysis.biasLevel,
        summary: article.biasAnalysis.biasIndicators.length > 0 
          ? `Bias indicators detected: ${article.biasAnalysis.biasIndicators.join(', ')}`
          : 'Analysis shows balanced reporting with minimal bias indicators.',
        category: getCategoryFromTitle(article.title),
        analysisDate: new Date().toISOString(),
        politicalLean: article.biasAnalysis.politicalLean,
        biasIndicators: article.biasAnalysis.biasIndicators
      }));
      
      setArticles(transformedArticles);
      setLastUpdated(new Date());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load news articles';
      console.error('Error loading news:', err);
      
      // Don't show error if we're using fallback data successfully
      if (articles.length === 0) {
        setError(`${errorMessage}. Using demo data for now. Click refresh to retry.`);
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  // Categorize articles based on content - Indian context aware
  const getCategoryFromTitle = (title: string): string => {
    const lowerTitle = title.toLowerCase();
    
    // Politics - Indian and international
    if (lowerTitle.includes('politic') || lowerTitle.includes('election') || lowerTitle.includes('government') ||
        lowerTitle.includes('parliament') || lowerTitle.includes('lok sabha') || lowerTitle.includes('rajya sabha') ||
        lowerTitle.includes('modi') || lowerTitle.includes('bjp') || lowerTitle.includes('congress') ||
        lowerTitle.includes('supreme court') || lowerTitle.includes('reservation')) return 'Politics';
    
    // Health
    if (lowerTitle.includes('health') || lowerTitle.includes('medical') || lowerTitle.includes('drug') ||
        lowerTitle.includes('aiims') || lowerTitle.includes('hospital') || lowerTitle.includes('doctor')) return 'Health';
    
    // Technology
    if (lowerTitle.includes('tech') || lowerTitle.includes('software') || lowerTitle.includes('ai') ||
        lowerTitle.includes('digital india') || lowerTitle.includes('startup') || lowerTitle.includes('it sector')) return 'Technology';
    
    // Environment
    if (lowerTitle.includes('climat') || lowerTitle.includes('environment') || lowerTitle.includes('energy') ||
        lowerTitle.includes('monsoon') || lowerTitle.includes('pollution') || lowerTitle.includes('green')) return 'Environment';
    
    // Finance - Indian focus
    if (lowerTitle.includes('market') || lowerTitle.includes('stock') || lowerTitle.includes('econom') ||
        lowerTitle.includes('rbi') || lowerTitle.includes('repo rate') || lowerTitle.includes('rupee') ||
        lowerTitle.includes('sensex') || lowerTitle.includes('nifty') || lowerTitle.includes('adani') ||
        lowerTitle.includes('tata') || lowerTitle.includes('reliance')) return 'Finance';
    
    // Sports - Indian focus
    if (lowerTitle.includes('sport') || lowerTitle.includes('cricket') || lowerTitle.includes('match') ||
        lowerTitle.includes('ipl') || lowerTitle.includes('olympics') || lowerTitle.includes('border-gavaskar')) return 'Sports';
    
    return 'General';
  };
  
  // Load articles on component mount
  useEffect(() => {
    loadNewsArticles();
  }, []);

  const categories = ['all', 'Politics', 'Finance', 'Health', 'Technology', 'Environment', 'Sports', 'General'];

  const filteredItems = articles.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.source.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.author && item.author.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getBiasLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'moderate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-muted text-muted-foreground';
    }
  };
  
  const getPoliticalLeanColor = (lean: string) => {
    switch (lean) {
      case 'Left': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Right': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Center': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'Neutral': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Reset API fallback to retry real API calls
    newsApiService.resetFallback();
    await loadNewsArticles();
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
          <p className="text-muted-foreground">
            AI-powered bias detection across Indian and international news sources
            {lastUpdated && (
              <span className="ml-2 text-xs">• Last updated: {lastUpdated.toLocaleTimeString()}</span>
            )}
          </p>
        </div>
        <Button 
          onClick={handleRefresh}
          disabled={isRefreshing || isLoading}
          className="bg-gradient-primary hover:opacity-90"
        >
          {isRefreshing ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4 mr-2" />
          )}
          Refresh Feed
        </Button>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Real News Success Notice */}
      {!isLoading && !error && articles.length > 0 && (
        articles[0]?.id?.startsWith('alt-') || 
        articles[0]?.id?.startsWith('newsdata-') || 
        articles[0]?.id?.startsWith('guardian-') || 
        articles[0]?.id?.startsWith('live-') ||
        articles[0]?.id?.startsWith('live-news-')
      ) && (
        <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
          <AlertCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800 dark:text-green-200">
            📰 Successfully loaded {articles.length} live news articles from Indian sources including Times of India, The Hindu, NDTV, BBC India, and Reuters!
          </AlertDescription>
        </Alert>
      )}

      {/* Demo Data Notice */}
      {!isLoading && !error && articles.length > 0 && articles[0]?.id?.startsWith('mock-') && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Currently showing demo articles due to API limitations. 
            <Button 
              variant="link" 
              className="p-0 h-auto font-normal underline ml-1"
              onClick={handleRefresh}
            >
              Click here to try fetching live news again.
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Statistics */}
      {!isLoading && articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold">{articles.length}</div>
              <div className="text-sm text-muted-foreground">Total Articles</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {articles.filter(a => a.biasLevel === 'Low').length}
              </div>
              <div className="text-sm text-muted-foreground">Low Bias</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {articles.filter(a => a.biasLevel === 'Moderate').length}
              </div>
              <div className="text-sm text-muted-foreground">Moderate Bias</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">
                {articles.filter(a => a.biasLevel === 'High').length}
              </div>
              <div className="text-sm text-muted-foreground">High Bias</div>
            </CardContent>
          </Card>
        </div>
      )}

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
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="bg-gradient-card border-border/50">
                  <Skeleton className="aspect-video rounded-t-lg" />
                  <CardContent className="p-4 space-y-3">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-12 w-full" />
                    <div className="flex justify-between">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedCategory !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'No articles are currently available. Try refreshing.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} className="group bg-gradient-card border-border/50 backdrop-blur-sm shadow-card hover:shadow-elegant transition-all duration-300 cursor-pointer">
                  <div className="aspect-video bg-muted/30 rounded-t-lg overflow-hidden">
                    {item.urlToImage ? (
                      <img 
                        src={item.urlToImage} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    ) : null}
                    <div className={`w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center ${item.urlToImage ? 'hidden' : ''}`}>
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
                      <span className="font-medium">{item.source.name}</span>
                      <span>•</span>
                      <span>{formatTimeAgo(item.publishedAt)}</span>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description || item.summary}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                        <Badge className={`text-xs ${getBiasLevelColor(item.biasLevel)}`}>
                          {item.biasLevel}
                        </Badge>
                        <Badge className={`text-xs ${getPoliticalLeanColor(item.politicalLean)}`}>
                          {item.politicalLean}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Bookmark className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          onClick={() => window.open(item.url, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="list" className="space-y-4 mt-6">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Card key={i} className="bg-gradient-card border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      <Skeleton className="w-32 h-24 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-16 w-full" />
                        <div className="flex justify-between">
                          <Skeleton className="h-6 w-32" />
                          <Skeleton className="h-6 w-24" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedCategory !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'No articles are currently available. Try refreshing.'}
              </p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <Card key={item.id} className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card hover:shadow-elegant transition-all cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="w-32 h-24 bg-muted/30 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {item.urlToImage ? (
                        <img 
                          src={item.urlToImage} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      <div className={`w-full h-full flex items-center justify-center ${item.urlToImage ? 'hidden' : ''}`}>
                        <Newspaper className="w-8 h-8 text-muted-foreground/50" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <BiasGauge score={item.biasScore} size="sm" />
                      </div>
                      
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="font-medium">{item.source.name}</span>
                        <span>•</span>
                        {item.author && (
                          <>
                            <span>{item.author}</span>
                            <span>•</span>
                          </>
                        )}
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(item.publishedAt)}</span>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.description || item.summary}
                      </p>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            {item.category}
                          </Badge>
                          <Badge className={`text-xs ${getBiasLevelColor(item.biasLevel)}`}>
                            {item.biasLevel}
                          </Badge>
                          <Badge className={`text-xs ${getPoliticalLeanColor(item.politicalLean)}`}>
                            {item.politicalLean}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Bookmark className="w-4 h-4 mr-1" />
                            Save
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => window.open(item.url, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MediaAnalysis;