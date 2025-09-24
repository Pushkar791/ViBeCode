import axios from 'axios';

const NEWS_API_KEY = '02c47ebcd7114bb7a88c7d073dc3e5d6';
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

// CORS proxy for development (News API blocks browser requests)
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

// Fallback mock data when API is not accessible - Indian Media Focus
const MOCK_ARTICLES: NewsArticle[] = [
  {
    id: 'mock-1',
    source: { id: 'the-times-of-india', name: 'The Times of India' },
    author: 'TOI Political Bureau',
    title: 'Parliament Passes Digital India Bill Amid Opposition Protests',
    description: 'The Lok Sabha approved the comprehensive Digital India legislation despite fierce opposition criticism over privacy concerns and regulatory overreach.',
    url: 'https://timesofindia.indiatimes.com/india/parliament-passes-digital-india-bill',
    urlToImage: 'https://images.unsplash.com/photo-1529258283598-8d6fe60b27f4?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    content: 'The controversial Digital India Bill was passed today with the ruling party claiming it will revolutionize governance...'
  },
  {
    id: 'mock-2',
    source: { id: 'the-hindu', name: 'The Hindu' },
    author: 'Priya Ramachandran',
    title: 'Monsoon Deficit Raises Concerns Over Kharif Crop Production',
    description: 'Agricultural experts warn that below-normal rainfall in key farming regions could significantly impact this year\'s food grain output.',
    url: 'https://thehindu.com/news/national/monsoon-deficit-agriculture',
    urlToImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 75).toISOString(),
    content: 'The India Meteorological Department reports a 15% deficit in monsoon rainfall across major agricultural states...'
  },
  {
    id: 'mock-3',
    source: { id: 'ndtv', name: 'NDTV' },
    author: 'NDTV Bureau',
    title: 'Supreme Court Delivers Split Verdict on Reservation Policy',
    description: 'The apex court\'s divided judgment on caste-based reservations in educational institutions has sparked nationwide debate.',
    url: 'https://ndtv.com/india-news/supreme-court-reservation-verdict',
    urlToImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    content: 'In a landmark but controversial decision, the Supreme Court delivered a 2-1 split verdict on reservation policies...'
  },
  {
    id: 'mock-4',
    source: { id: 'india-today', name: 'India Today' },
    author: 'Rajesh Kumar',
    title: 'Adani Group Announces ₹2 Lakh Crore Green Energy Investment',
    description: 'The conglomerate unveils massive renewable energy expansion plans, targeting carbon neutrality by 2030 amid ongoing controversies.',
    url: 'https://indiatoday.in/business/story/adani-green-energy-investment',
    urlToImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    content: 'Despite facing regulatory scrutiny, Adani Group has announced ambitious plans for renewable energy infrastructure...'
  },
  {
    id: 'mock-5',
    source: { id: 'business-standard', name: 'Business Standard' },
    author: 'Anjali Sharma',
    title: 'RBI Maintains Repo Rate at 6.5% Amid Inflation Concerns',
    description: 'The central bank keeps interest rates unchanged while signaling readiness to act if inflation pressures mount further.',
    url: 'https://business-standard.com/economy/rbi-repo-rate-decision',
    urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 150).toISOString(),
    content: 'The Reserve Bank of India\'s monetary policy committee voted unanimously to keep the repo rate steady...'
  },
  {
    id: 'mock-6',
    source: { id: 'zee-news', name: 'Zee News' },
    author: 'Zee News Team',
    title: 'Border Tensions Escalate as China Increases Military Presence',
    description: 'Intelligence reports suggest significant Chinese troop buildup along LAC, prompting strong response from Indian armed forces.',
    url: 'https://zeenews.india.com/india/border-tensions-china-lac',
    urlToImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    content: 'Military sources confirm heightened alert status along the Line of Actual Control following Chinese aggressive posturing...'
  },
  {
    id: 'mock-7',
    source: { id: 'financial-express', name: 'Financial Express' },
    author: 'FE Bureau',
    title: 'Tech Sector Layoffs Continue as IT Giants Cut Workforce',
    description: 'Major Indian IT companies announce job cuts citing global economic uncertainty and reduced client demand.',
    url: 'https://financialexpress.com/business/technology/it-sector-layoffs',
    urlToImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 210).toISOString(),
    content: 'The Indian information technology sector faces unprecedented challenges as companies restructure operations...'
  },
  {
    id: 'mock-8',
    source: { id: 'news18', name: 'News18' },
    author: 'Kavita Singh',
    title: 'G20 Summit: PM Modi Emphasizes Global South Leadership',
    description: 'Prime Minister advocates for developing nations\' greater representation in international decision-making bodies.',
    url: 'https://news18.com/politics/g20-summit-modi-global-south',
    urlToImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    content: 'At the G20 summit, Prime Minister Modi called for reformed global governance structures that better represent...'
  },
  {
    id: 'mock-9',
    source: { id: 'the-hindu', name: 'The Hindu' },
    author: 'Chennai Bureau',
    title: 'Tamil Nadu Leads India in Electric Vehicle Adoption',
    description: 'State government\'s progressive EV policy results in highest electric vehicle sales per capita in the country.',
    url: 'https://thehindu.com/news/cities/chennai/tamil-nadu-ev-adoption',
    urlToImage: 'https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 270).toISOString(),
    content: 'Tamil Nadu\'s comprehensive electric vehicle infrastructure and incentive programs have made it the national leader...'
  },
  {
    id: 'mock-10',
    source: { id: 'ndtv', name: 'NDTV' },
    author: 'Health Desk',
    title: 'AIIMS Delhi Performs First Successful Robot-Assisted Heart Surgery',
    description: 'Medical breakthrough as doctors use advanced robotic technology for complex cardiac procedure on 8-year-old patient.',
    url: 'https://ndtv.com/health/aiims-robot-heart-surgery',
    urlToImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    content: 'The pediatric cardiac surgery team at AIIMS New Delhi achieved a medical milestone using state-of-the-art robotic systems...'
  },
  {
    id: 'mock-11',
    source: { id: 'india-today', name: 'India Today' },
    author: 'Sports Bureau',
    title: 'Indian Cricket Team Dominates Australia in Border-Gavaskar Trophy',
    description: 'Stellar bowling performance leads India to commanding victory in opening Test match of the highly anticipated series.',
    url: 'https://indiatoday.in/sports/cricket/story/india-australia-border-gavaskar-trophy',
    urlToImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 330).toISOString(),
    content: 'The Indian bowling attack dismantled the Australian batting lineup on day one of the crucial Test series...'
  },
  {
    id: 'mock-12',
    source: { id: 'business-standard', name: 'Business Standard' },
    author: 'Mumbai Bureau',
    title: 'Mumbai Metro Phase 3 Project Faces Delays Due to Land Acquisition',
    description: 'Infrastructure development stalled as state government struggles to acquire required land parcels from private owners.',
    url: 'https://business-standard.com/infrastructure/mumbai-metro-delays',
    urlToImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400',
    publishedAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    content: 'The ambitious Mumbai Metro expansion project encounters significant hurdles as land acquisition proceeds slowly...'
  }
];

// Major news sources to fetch from (International + Indian)
const NEWS_SOURCES = [
  // International sources
  'bbc-news',
  'reuters',
  'cnn',
  'al-jazeera-english',
  'bloomberg',
  // Indian news sources
  'the-times-of-india',
  'the-hindu',
  'india-today',
  'ndtv',
  'business-standard',
  'financial-express',
  'news18',
  'zee-news'
];

export interface NewsArticle {
  id: string;
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

export interface BiasAnalysisResult {
  sentiment: {
    score: number;
    comparative: number;
    calculation: Array<{ [key: string]: number }>;
    tokens: string[];
    words: string[];
    positive: string[];
    negative: string[];
  };
  biasScore: number;
  biasLevel: 'Low' | 'Moderate' | 'High';
  biasIndicators: string[];
  politicalLean: 'Left' | 'Center' | 'Right' | 'Neutral';
}

export interface AnalyzedArticle extends NewsArticle {
  biasAnalysis: BiasAnalysisResult;
}

class NewsApiService {
  private apiKey: string;
  private baseUrl: string;
  private useFallback: boolean = false;

  constructor() {
    this.apiKey = NEWS_API_KEY;
    this.baseUrl = NEWS_API_BASE_URL;
  }

  /**
   * Get mock articles with dynamic timestamps
   */
  private getMockArticles(): NewsArticle[] {
    return MOCK_ARTICLES.map((article, index) => ({
      ...article,
      id: `mock-${Date.now()}-${index}`,
      publishedAt: new Date(Date.now() - 1000 * 60 * (30 + index * 30)).toISOString()
    }));
  }

  /**
   * Try to fetch from News API with fallback
   */
  private async fetchWithFallback<T>(
    fetchFunction: () => Promise<T>,
    fallbackData: T
  ): Promise<T> {
    if (this.useFallback) {
      console.log('Using fallback data due to previous API failures');
      return fallbackData;
    }

    try {
      const result = await fetchFunction();
      return result;
    } catch (error) {
      console.warn('API call failed, using fallback data:', error);
      this.useFallback = true;
      return fallbackData;
    }
  }

  /**
   * Fetch top headlines from multiple news sources
   */
  async getTopHeadlines(
    country: string = 'us',
    category?: string,
    pageSize: number = 20
  ): Promise<NewsArticle[]> {
    return this.fetchWithFallback(
      async () => {
        // Try direct API call first
        let response;
        try {
          response = await axios.get<NewsResponse>(`${this.baseUrl}/top-headlines`, {
            params: {
              apiKey: this.apiKey,
              country,
              category,
              pageSize,
            },
            timeout: 10000,
          });
        } catch (directError) {
          // If direct call fails due to CORS, try with CORS proxy
          console.log('Direct API call failed, trying CORS proxy...');
          const apiUrl = `${this.baseUrl}/top-headlines?apiKey=${this.apiKey}&country=${country}&pageSize=${pageSize}${category ? `&category=${category}` : ''}`;
          const proxyUrl = `${CORS_PROXY}${encodeURIComponent(apiUrl)}`;
          response = await axios.get<NewsResponse>(proxyUrl, { timeout: 15000 });
        }

        return response.data.articles.map(article => ({
          ...article,
          id: `${article.source.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        }));
      },
      this.getMockArticles().slice(0, pageSize)
    );
  }

  /**
   * Fetch news from specific sources
   */
  async getNewsBySource(sources: string[] = NEWS_SOURCES): Promise<NewsArticle[]> {
    try {
      const sourcesString = sources.join(',');
      const response = await axios.get<NewsResponse>(`${this.baseUrl}/top-headlines`, {
        params: {
          apiKey: this.apiKey,
          sources: sourcesString,
          pageSize: 100, // Get more articles to have variety
        },
      });

      return response.data.articles.map(article => ({
        ...article,
        id: `${article.source.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }));
    } catch (error) {
      console.error('Error fetching news by source:', error);
      throw new Error('Failed to fetch news from sources');
    }
  }

  /**
   * Search for news articles by keyword
   */
  async searchNews(
    query: string,
    sortBy: 'relevancy' | 'popularity' | 'publishedAt' = 'publishedAt',
    pageSize: number = 20
  ): Promise<NewsArticle[]> {
    try {
      const response = await axios.get<NewsResponse>(`${this.baseUrl}/everything`, {
        params: {
          apiKey: this.apiKey,
          q: query,
          sortBy,
          pageSize,
          language: 'en',
        },
      });

      return response.data.articles.map(article => ({
        ...article,
        id: `${article.source.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      }));
    } catch (error) {
      console.error('Error searching news:', error);
      throw new Error('Failed to search news articles');
    }
  }

  /**
   * Get diverse news from multiple sources for bias analysis - with Indian focus
   */
  async getDiverseNews(): Promise<NewsArticle[]> {
    // First try the alternative news service for real news
    try {
      const { alternativeNewsService } = await import('./alternativeNewsApi');
      const realNews = await alternativeNewsService.getAggregatedNews();
      
      if (realNews && realNews.length > 0) {
        console.log(`✅ Got ${realNews.length} real news articles from alternative sources`);
        return realNews;
      }
    } catch (error) {
      console.warn('Alternative news service failed, trying News API:', error);
    }
    
    // Fallback to News API if alternative fails
    return this.fetchWithFallback(
      async () => {
        try {
          // Try to get Indian news first, then international
          const [indianNews, internationalNews] = await Promise.all([
            this.getTopHeadlines('in', undefined, 20),
            this.getTopHeadlines('us', undefined, 15)
          ]);
          
          return [...indianNews, ...internationalNews].slice(0, 30);
        } catch (error) {
          console.warn('Failed to get diverse news, trying fallback:', error);
          try {
            return await this.getTopHeadlines('in', undefined, 30);
          } catch {
            return await this.getTopHeadlines('us', undefined, 30);
          }
        }
      },
      this.getMockArticles()
    );
  }

  /**
   * Reset fallback flag to retry API calls
   */
  resetFallback(): void {
    this.useFallback = false;
    console.log('API fallback reset - will retry real API calls');
  }
}

export const newsApiService = new NewsApiService();