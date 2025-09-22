import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { BiasGauge } from '@/components/BiasGauge';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Lightbulb,
  Copy,
  Download,
  Share2
} from 'lucide-react';

interface AnalysisResult {
  biasScore: number;
  manipulativeWords: Array<{ word: string; type: string; severity: 'low' | 'medium' | 'high'; position: number }>;
  neutralRephrase: string;
  explanation: string;
  categories: Array<{ name: string; score: number; details: string }>;
  suggestions: string[];
  confidence: number;
}

const BiasAnalysis: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockAnalyze = async (text: string): Promise<AnalysisResult> => {
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const words = text.split(' ');
    const manipulativeWords = [
      { word: 'devastating', type: 'Emotional Appeal', severity: 'high' as const, position: 5 },
      { word: 'experts claim', type: 'False Authority', severity: 'medium' as const, position: 12 },
      { word: 'shocking', type: 'Sensationalism', severity: 'high' as const, position: 18 },
      { word: 'everyone knows', type: 'Bandwagon', severity: 'medium' as const, position: 25 },
    ];
    
    return {
      biasScore: Math.floor(Math.random() * 40) + 60,
      manipulativeWords,
      neutralRephrase: text.replace(/devastating|shocking/g, 'significant').replace(/experts claim/g, 'studies suggest').replace(/everyone knows/g, 'research indicates'),
      explanation: 'This text contains multiple forms of bias including emotional language, appeal to false authority, and sensationalism. These techniques can manipulate reader perception and prevent objective analysis.',
      categories: [
        { name: 'Emotional Language', score: 85, details: 'Uses words designed to provoke emotional rather than rational response' },
        { name: 'Source Credibility', score: 30, details: 'Vague references to authorities without specific citations' },
        { name: 'Balanced Perspective', score: 25, details: 'Presents only one side of complex issues' },
        { name: 'Factual Accuracy', score: 45, details: 'Makes claims without supporting evidence' },
      ],
      suggestions: [
        'Remove emotionally charged adjectives like "devastating" and "shocking"',
        'Provide specific source citations instead of vague authority claims',
        'Include multiple perspectives on the topic',
        'Use more neutral, descriptive language',
        'Support claims with verifiable data and statistics'
      ],
      confidence: 92
    };
  };

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    const result = await mockAnalyze(inputText);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const highlightText = (text: string, words: any[]) => {
    let highlightedText = text;
    words.forEach((item) => {
      const regex = new RegExp(`(${item.word})`, 'gi');
      const className = item.severity === 'high' ? 'bg-destructive/20 text-destructive' : 
                      item.severity === 'medium' ? 'bg-warning/20 text-warning' : 
                      'bg-success/20 text-success';
      highlightedText = highlightedText.replace(regex, `<span class="${className} px-1 py-0.5 rounded font-medium">$1</span>`);
    });
    return highlightedText;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Bias Analysis</h1>
        <p className="text-muted-foreground">Advanced AI-powered detection of bias and manipulation in text</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-6">
          <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent" />
                Text Input
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Paste your article, news content, or any text for bias analysis..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="min-h-[300px] bg-background/50 border-border/50 focus:border-primary/50 resize-none"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{inputText.length} characters</span>
                <span>{inputText.split(' ').filter(word => word.length > 0).length} words</span>
              </div>
              <Button 
                onClick={handleAnalyze}
                disabled={!inputText.trim() || isAnalyzing}
                className="w-full bg-gradient-primary hover:opacity-90 shadow-glow-primary font-semibold h-12"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                    Analyzing Text...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Analyze for Bias
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Analysis Progress */}
          {isAnalyzing && (
            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <span className="text-foreground font-medium">Processing Analysis</span>
                  </div>
                  <Progress value={75} className="w-full" />
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>✓ Tokenizing text content</p>
                    <p>✓ Detecting manipulative patterns</p>
                    <p>⟳ Calculating bias metrics</p>
                    <p>○ Generating suggestions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {analysis ? (
            <>
              {/* Bias Score Card */}
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Bias Score</span>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        {analysis.confidence}% Confidence
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  <BiasGauge score={analysis.biasScore} size="lg" />
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    {analysis.explanation}
                  </p>
                </CardContent>
              </Card>

              {/* Detailed Analysis */}
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardContent className="p-0">
                  <Tabs defaultValue="highlights" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="highlights">Highlights</TabsTrigger>
                      <TabsTrigger value="categories">Categories</TabsTrigger>
                      <TabsTrigger value="rephrase">Rephrase</TabsTrigger>
                      <TabsTrigger value="suggestions">Tips</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="highlights" className="p-6 space-y-4">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Highlighted Text</h4>
                        <div 
                          className="p-4 bg-background/50 rounded-lg border border-border/30 text-foreground leading-relaxed"
                          dangerouslySetInnerHTML={{ 
                            __html: highlightText(inputText, analysis.manipulativeWords) 
                          }}
                        />
                        <div className="space-y-2">
                          <h5 className="font-medium text-foreground">Detected Issues</h5>
                          {analysis.manipulativeWords.map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background/30 border border-border/20">
                              <div className="flex items-center gap-2">
                                {item.severity === 'high' ? <XCircle className="w-4 h-4 text-destructive" /> :
                                 item.severity === 'medium' ? <AlertTriangle className="w-4 h-4 text-warning" /> :
                                 <CheckCircle className="w-4 h-4 text-success" />}
                                <span className="font-medium text-foreground">"{item.word}"</span>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {item.type}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="categories" className="p-6 space-y-4">
                      {analysis.categories.map((category, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-foreground">{category.name}</span>
                            <span className="text-sm text-muted-foreground">{category.score}%</span>
                          </div>
                          <Progress value={category.score} className="h-2" />
                          <p className="text-sm text-muted-foreground">{category.details}</p>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="rephrase" className="p-6 space-y-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">Neutral Version</h4>
                          <Button variant="outline" size="sm">
                            <Copy className="w-4 h-4 mr-1" />
                            Copy
                          </Button>
                        </div>
                        <div className="p-4 bg-background/50 rounded-lg border border-border/30 text-foreground leading-relaxed">
                          {analysis.neutralRephrase}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="suggestions" className="p-6 space-y-4">
                      <div className="space-y-3">
                        {analysis.suggestions.map((suggestion, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-background/30">
                            <Lightbulb className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-foreground">{suggestion}</span>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center">
                  <Shield className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-muted-foreground">Enter text and click "Analyze for Bias" to see detailed results</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default BiasAnalysis;