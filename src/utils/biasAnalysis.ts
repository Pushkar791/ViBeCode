import Sentiment from 'sentiment';
import { BiasAnalysisResult, NewsArticle } from '../services/newsApi';

const sentiment = new Sentiment();

// Bias indicator keywords and phrases - Global + Indian Context
const BIAS_INDICATORS = {
  left: [
    // Global left indicators
    'progressive', 'liberal', 'social justice', 'climate change', 'inequality',
    'systemic', 'marginalized', 'oppression', 'diversity', 'inclusion',
    'wealth gap', 'corporate greed', 'grassroots', 'activism',
    // Indian left indicators
    'secular', 'pluralism', 'minority rights', 'dalit rights', 'reservation policy',
    'anti-fascist', 'communal harmony', 'adivasi rights', 'farmer protests',
    'workers rights', 'anti-corporate', 'people\'s movement'
  ],
  right: [
    // Global right indicators
    'conservative', 'traditional values', 'law and order', 'fiscal responsibility',
    'free market', 'individual liberty', 'personal responsibility', 'patriot',
    'heritage', 'family values', 'limited government', 'constitutional',
    // Indian right indicators
    'hindutva', 'cultural nationalism', 'sanskriti', 'dharma', 'bharatiya',
    'anti-terrorism', 'border security', 'surgical strike', 'development model',
    'digital india', 'atmanirbhar', 'nationalist', 'bharat mata'
  ],
  emotional: [
    'outrageous', 'shocking', 'devastating', 'incredible', 'unbelievable',
    'explosive', 'bombshell', 'stunning', 'alarming', 'terrifying',
    'amazing', 'fantastic', 'tremendous', 'phenomenal'
  ],
  loaded: [
    'allegedly', 'reportedly', 'sources claim', 'insiders say', 'rumors suggest',
    'critics argue', 'supporters believe', 'many say', 'some experts',
    'it is believed', 'apparently', 'supposedly'
  ],
  extreme: [
    'never', 'always', 'all', 'none', 'every', 'completely', 'totally',
    'absolutely', 'entirely', 'perfectly', 'utterly', 'exclusively'
  ]
};

// Source bias mappings (simplified for demo) - International + Indian Media
const SOURCE_BIAS = {
  // International Sources
  'CNN': { lean: 'Left', bias: 0.3 },
  'Fox News': { lean: 'Right', bias: 0.4 },
  'BBC News': { lean: 'Center', bias: 0.1 },
  'Reuters': { lean: 'Center', bias: 0.1 },
  'Associated Press': { lean: 'Center', bias: 0.1 },
  'The Washington Post': { lean: 'Left', bias: 0.2 },
  'Al Jazeera English': { lean: 'Left', bias: 0.3 },
  'NPR': { lean: 'Left', bias: 0.2 },
  'ABC News': { lean: 'Center', bias: 0.15 },
  'Bloomberg': { lean: 'Center', bias: 0.1 },
  
  // Indian Media Sources
  'The Times of India': { lean: 'Center', bias: 0.2 },
  'The Hindu': { lean: 'Left', bias: 0.25 },
  'India Today': { lean: 'Center', bias: 0.2 },
  'NDTV': { lean: 'Left', bias: 0.3 },
  'Business Standard': { lean: 'Center', bias: 0.15 },
  'Financial Express': { lean: 'Center', bias: 0.15 },
  'News18': { lean: 'Right', bias: 0.35 },
  'Zee News': { lean: 'Right', bias: 0.4 },
  'Republic TV': { lean: 'Right', bias: 0.45 },
  'India TV': { lean: 'Right', bias: 0.3 },
  'Aaj Tak': { lean: 'Center', bias: 0.25 },
  'The Wire': { lean: 'Left', bias: 0.35 },
  'The Print': { lean: 'Center', bias: 0.2 },
  'Scroll.in': { lean: 'Left', bias: 0.3 }
};

/**
 * Analyze text for bias indicators
 */
function analyzeBiasIndicators(text: string): {
  indicators: string[];
  scores: { [key: string]: number };
} {
  const lowerText = text.toLowerCase();
  const indicators: string[] = [];
  const scores = {
    left: 0,
    right: 0,
    emotional: 0,
    loaded: 0,
    extreme: 0
  };

  // Check for bias indicators
  Object.entries(BIAS_INDICATORS).forEach(([category, keywords]) => {
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = text.match(regex);
      if (matches) {
        indicators.push(`${category}: "${keyword}"`);
        scores[category as keyof typeof scores] += matches.length;
      }
    });
  });

  return { indicators, scores };
}

/**
 * Calculate overall bias score
 */
function calculateBiasScore(
  sentimentScore: number,
  biasScores: { [key: string]: number },
  sourceBias: number
): {
  biasScore: number;
  biasLevel: 'Low' | 'Moderate' | 'High';
} {
  // Normalize sentiment score (-5 to 5 range to 0-1)
  const normalizedSentiment = Math.abs(sentimentScore) / 10;
  
  // Weight different bias factors
  const emotionalBias = Math.min(biasScores.emotional * 0.1, 1);
  const loadedLanguageBias = Math.min(biasScores.loaded * 0.15, 1);
  const extremeLanguageBias = Math.min(biasScores.extreme * 0.2, 1);
  const politicalBias = Math.max(biasScores.left, biasScores.right) * 0.1;
  
  // Combine all bias factors
  const combinedBias = (
    normalizedSentiment * 0.3 +
    emotionalBias * 0.2 +
    loadedLanguageBias * 0.2 +
    extremeLanguageBias * 0.15 +
    politicalBias * 0.1 +
    sourceBias * 0.05
  );

  const biasScore = Math.min(combinedBias, 1);
  
  let biasLevel: 'Low' | 'Moderate' | 'High';
  if (biasScore < 0.3) {
    biasLevel = 'Low';
  } else if (biasScore < 0.6) {
    biasLevel = 'Moderate';
  } else {
    biasLevel = 'High';
  }

  return { biasScore, biasLevel };
}

/**
 * Determine political lean based on bias indicators
 */
function determinePoliticalLean(
  biasScores: { [key: string]: number },
  sourceName: string
): 'Left' | 'Center' | 'Right' | 'Neutral' {
  const sourceInfo = SOURCE_BIAS[sourceName as keyof typeof SOURCE_BIAS];
  
  // If we have source info, use it as a base
  if (sourceInfo) {
    // Adjust based on content analysis
    const leftScore = biasScores.left;
    const rightScore = biasScores.right;
    
    if (leftScore > rightScore + 2) {
      return 'Left';
    } else if (rightScore > leftScore + 2) {
      return 'Right';
    } else {
      return sourceInfo.lean as 'Left' | 'Center' | 'Right';
    }
  }
  
  // Fallback to content-based analysis
  const leftScore = biasScores.left;
  const rightScore = biasScores.right;
  
  if (leftScore > rightScore + 1) {
    return 'Left';
  } else if (rightScore > leftScore + 1) {
    return 'Right';
  } else if (leftScore > 0 || rightScore > 0) {
    return 'Center';
  } else {
    return 'Neutral';
  }
}

/**
 * Main function to analyze article for bias
 */
export function analyzeBias(article: NewsArticle): BiasAnalysisResult {
  // Combine title and description for analysis
  const textToAnalyze = `${article.title} ${article.description || ''}`;
  
  // Get sentiment analysis
  const sentimentResult = sentiment.analyze(textToAnalyze);
  
  // Analyze bias indicators
  const { indicators, scores: biasScores } = analyzeBiasIndicators(textToAnalyze);
  
  // Get source bias if available
  const sourceBias = SOURCE_BIAS[article.source.name as keyof typeof SOURCE_BIAS]?.bias || 0;
  
  // Calculate overall bias score
  const { biasScore, biasLevel } = calculateBiasScore(
    sentimentResult.score,
    biasScores,
    sourceBias
  );
  
  // Determine political lean
  const politicalLean = determinePoliticalLean(biasScores, article.source.name);
  
  return {
    sentiment: sentimentResult,
    biasScore: Math.round(biasScore * 100) / 100, // Round to 2 decimal places
    biasLevel,
    biasIndicators: indicators.slice(0, 5), // Limit to top 5 indicators
    politicalLean
  };
}

/**
 * Analyze multiple articles and return statistics
 */
export function analyzeMultipleArticles(articles: NewsArticle[]): {
  analyzedArticles: (NewsArticle & { biasAnalysis: BiasAnalysisResult })[];
  overallStats: {
    averageBias: number;
    biasDistribution: { [key: string]: number };
    politicalDistribution: { [key: string]: number };
    mostBiasedSources: Array<{ source: string; averageBias: number }>;
  };
} {
  const analyzedArticles = articles.map(article => ({
    ...article,
    biasAnalysis: analyzeBias(article)
  }));

  // Calculate overall statistics
  const totalBias = analyzedArticles.reduce((sum, article) => sum + article.biasAnalysis.biasScore, 0);
  const averageBias = totalBias / analyzedArticles.length;

  // Bias level distribution
  const biasDistribution = analyzedArticles.reduce((dist, article) => {
    const level = article.biasAnalysis.biasLevel;
    dist[level] = (dist[level] || 0) + 1;
    return dist;
  }, {} as { [key: string]: number });

  // Political lean distribution
  const politicalDistribution = analyzedArticles.reduce((dist, article) => {
    const lean = article.biasAnalysis.politicalLean;
    dist[lean] = (dist[lean] || 0) + 1;
    return dist;
  }, {} as { [key: string]: number });

  // Most biased sources
  const sourceStats = analyzedArticles.reduce((stats, article) => {
    const source = article.source.name;
    if (!stats[source]) {
      stats[source] = { total: 0, count: 0 };
    }
    stats[source].total += article.biasAnalysis.biasScore;
    stats[source].count += 1;
    return stats;
  }, {} as { [key: string]: { total: number; count: number } });

  const mostBiasedSources = Object.entries(sourceStats)
    .map(([source, data]) => ({
      source,
      averageBias: Math.round((data.total / data.count) * 100) / 100
    }))
    .sort((a, b) => b.averageBias - a.averageBias)
    .slice(0, 5);

  return {
    analyzedArticles,
    overallStats: {
      averageBias: Math.round(averageBias * 100) / 100,
      biasDistribution,
      politicalDistribution,
      mostBiasedSources
    }
  };
}