import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { BiasGauge } from './BiasGauge';
import { AlertTriangle, CheckCircle, XCircle, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AnalysisResult {
  biasScore: number;
  manipulativeWords: Array<{ word: string; type: string; severity: 'low' | 'medium' | 'high' }>;
  neutralRephrase: string;
  explanation: string;
  categories: Array<{ name: string; score: number }>;
}

export const BiasAnalyzer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockAnalyze = async (text: string): Promise<AnalysisResult> => {
    // Mock analysis function - replace with real AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const biasScore = Math.floor(Math.random() * 100);
    const mockWords = [
      { word: 'devastating', type: 'emotional', severity: 'high' as const },
      { word: 'experts claim', type: 'authority', severity: 'medium' as const },
      { word: 'shocking', type: 'sensational', severity: 'high' as const },
    ];
    
    return {
      biasScore,
      manipulativeWords: mockWords,
      neutralRephrase: text.replace(/devastating|shocking/g, 'significant').replace(/experts claim/g, 'studies suggest'),
      explanation: 'This text contains emotional language and appeal to authority without specific citations.',
      categories: [
        { name: 'Emotional Language', score: 75 },
        { name: 'Factual Accuracy', score: 45 },
        { name: 'Source Credibility', score: 30 },
        { name: 'Balanced Perspective', score: 20 },
      ]
    };
  };

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    const result = await mockAnalyze(inputText);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <XCircle className="w-4 h-4 text-destructive" />;
      case 'medium': return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'low': return <CheckCircle className="w-4 h-4 text-success" />;
      default: return null;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Section */}
      <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Text Analysis Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste your text here for bias analysis..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="min-h-[200px] bg-background/50 border-border/50 focus:border-primary/50 resize-none"
          />
          <Button 
            onClick={handleAnalyze}
            disabled={!inputText.trim() || isAnalyzing}
            className="w-full bg-gradient-primary hover:opacity-90 shadow-glow-primary font-semibold"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                Analyzing...
              </>
            ) : (
              'Analyze Text'
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results Section */}
      <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
        </CardHeader>
        <CardContent>
          {analysis ? (
            <div className="space-y-6">
              {/* Bias Gauge */}
              <div className="flex justify-center">
                <BiasGauge score={analysis.biasScore} size="md" />
              </div>

              {/* Manipulative Words */}
              <div>
                <h4 className="font-semibold mb-3 text-foreground">Detected Issues</h4>
                <div className="space-y-2">
                  {analysis.manipulativeWords.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/30">
                      <div className="flex items-center gap-2">
                        {getSeverityIcon(item.severity)}
                        <span className="font-medium text-foreground">"{item.word}"</span>
                      </div>
                      <Badge className={getSeverityColor(item.severity)}>
                        {item.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category Scores */}
              <div>
                <h4 className="font-semibold mb-3 text-foreground">Category Breakdown</h4>
                <div className="space-y-3">
                  {analysis.categories.map((category, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground">{category.name}</span>
                        <span className="text-muted-foreground">{category.score}%</span>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-1000 ${
                            category.score <= 30 ? 'bg-success' : 
                            category.score <= 60 ? 'bg-warning' : 'bg-destructive'
                          }`}
                          style={{ width: `${category.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              <div className="text-center">
                <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Enter text and click "Analyze" to see results</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};