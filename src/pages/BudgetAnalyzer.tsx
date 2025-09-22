import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { 
  Upload, 
  FileText, 
  PieChart as PieIcon,
  AlertTriangle,
  TrendingUp,
  Download,
  Eye
} from 'lucide-react';

interface BudgetData {
  fileName: string;
  totalBudget: number;
  sectors: Array<{ name: string; allocation: number; percentage: number; biasScore: number }>;
  biasAnalysis: {
    overallScore: number;
    manipulativeLanguage: string[];
    propaganda: string[];
    transparency: number;
  };
  yearOverYear: Array<{ year: string; budget: number; growth: number }>;
}

const BudgetAnalyzer: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [budgetData, setBudgetData] = useState<BudgetData | null>(null);

  const mockBudgetData: BudgetData = {
    fileName: 'National Budget 2024.pdf',
    totalBudget: 4500000000000,
    sectors: [
      { name: 'Defense', allocation: 900000000000, percentage: 20, biasScore: 75 },
      { name: 'Healthcare', allocation: 675000000000, percentage: 15, biasScore: 32 },
      { name: 'Education', allocation: 630000000000, percentage: 14, biasScore: 28 },
      { name: 'Infrastructure', allocation: 585000000000, percentage: 13, biasScore: 55 },
      { name: 'Social Security', allocation: 540000000000, percentage: 12, biasScore: 41 },
      { name: 'Agriculture', allocation: 450000000000, percentage: 10, biasScore: 48 },
      { name: 'Technology', allocation: 360000000000, percentage: 8, biasScore: 62 },
      { name: 'Environment', allocation: 270000000000, percentage: 6, biasScore: 38 },
      { name: 'Other', allocation: 90000000000, percentage: 2, biasScore: 51 }
    ],
    biasAnalysis: {
      overallScore: 58,
      manipulativeLanguage: [
        'unprecedented growth',
        'historic investment',
        'revolutionary changes',
        'game-changing initiatives'
      ],
      propaganda: [
        'Emphasis on defense spending with emotional justification',
        'Vague promises about economic impact',
        'Cherry-picked statistics to support narrative'
      ],
      transparency: 45
    },
    yearOverYear: [
      { year: '2019', budget: 3200000000000, growth: 0 },
      { year: '2020', budget: 3500000000000, growth: 9.4 },
      { year: '2021', budget: 3800000000000, growth: 8.6 },
      { year: '2022', budget: 4100000000000, growth: 7.9 },
      { year: '2023', budget: 4300000000000, growth: 4.9 },
      { year: '2024', budget: 4500000000000, growth: 4.7 }
    ]
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) return;
    
    setIsAnalyzing(true);
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 4000));
    setBudgetData(mockBudgetData);
    setIsAnalyzing(false);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount);
  };

  const getBiasColor = (score: number) => {
    if (score <= 30) return 'hsl(var(--success))';
    if (score <= 60) return 'hsl(var(--warning))';
    return 'hsl(var(--destructive))';
  };

  const getBiasLevel = (score: number) => {
    if (score <= 30) return 'Low';
    if (score <= 60) return 'Medium';
    return 'High';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Budget Analyzer</h1>
        <p className="text-muted-foreground">AI-powered analysis of government budgets and economic documents</p>
      </div>

      {/* Upload Section */}
      {!budgetData && (
        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5 text-accent" />
              Upload Budget Document
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border-2 border-dashed border-border/50 rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Upload Budget File</h3>
              <p className="text-muted-foreground mb-4">
                Support for PDF, CSV, Excel files. Maximum file size: 100MB
              </p>
              <input
                type="file"
                accept=".pdf,.csv,.xlsx,.xls"
                onChange={handleFileUpload}
                className="hidden"
                id="budget-upload"
              />
              <label htmlFor="budget-upload">
                <Button className="bg-gradient-primary hover:opacity-90" asChild>
                  <span>Choose File</span>
                </Button>
              </label>
            </div>

            {uploadedFile && (
              <div className="flex items-center justify-between p-4 bg-background/30 rounded-lg border border-border/30">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{uploadedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="bg-gradient-secondary hover:opacity-90"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    'Start Analysis'
                  )}
                </Button>
              </div>
            )}

            {isAnalyzing && (
              <div className="space-y-4">
                <Progress value={75} className="w-full" />
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>✓ Extracting budget data</p>
                  <p>✓ Analyzing sector allocations</p>
                  <p>⟳ Detecting propaganda patterns</p>
                  <p>○ Generating transparency score</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Analysis Results */}
      {budgetData && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Budget</p>
                    <p className="text-2xl font-bold text-foreground">{formatCurrency(budgetData.totalBudget)}</p>
                  </div>
                  <PieIcon className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bias Score</p>
                    <p className="text-2xl font-bold text-foreground">{budgetData.biasAnalysis.overallScore}</p>
                    <Badge className="mt-1 text-xs bg-warning text-warning-foreground">
                      {getBiasLevel(budgetData.biasAnalysis.overallScore)} Bias
                    </Badge>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-warning" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Transparency</p>
                    <p className="text-2xl font-bold text-foreground">{budgetData.biasAnalysis.transparency}%</p>
                    <Badge className="mt-1 text-xs bg-destructive text-destructive-foreground">
                      Needs Improvement
                    </Badge>
                  </div>
                  <Eye className="w-8 h-8 text-destructive" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">YoY Growth</p>
                    <p className="text-2xl font-bold text-foreground">4.7%</p>
                    <Badge className="mt-1 text-xs bg-success text-success-foreground">
                      Stable
                    </Badge>
                  </div>
                  <TrendingUp className="w-8 h-8 text-success" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analysis */}
          <Tabs defaultValue="sectors" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="sectors">Sector Analysis</TabsTrigger>
              <TabsTrigger value="bias">Bias Detection</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
              <TabsTrigger value="report">Report</TabsTrigger>
            </TabsList>

            <TabsContent value="sectors" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                  <CardHeader>
                    <CardTitle>Budget Allocation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={budgetData.sectors}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="percentage"
                          label={({ name, percentage }) => `${name}: ${percentage}%`}
                        >
                          {budgetData.sectors.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getBiasColor(entry.biasScore)} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value}%`, 'Allocation']} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                  <CardHeader>
                    <CardTitle>Sector Bias Scores</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {budgetData.sectors.map((sector, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-foreground">{sector.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">{formatCurrency(sector.allocation)}</span>
                              <Badge 
                                className="text-xs"
                                style={{ 
                                  backgroundColor: `${getBiasColor(sector.biasScore)}20`,
                                  color: getBiasColor(sector.biasScore),
                                  border: `1px solid ${getBiasColor(sector.biasScore)}40`
                                }}
                              >
                                {sector.biasScore}
                              </Badge>
                            </div>
                          </div>
                          <Progress value={sector.biasScore} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="bias" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                  <CardHeader>
                    <CardTitle>Manipulative Language</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {budgetData.biasAnalysis.manipulativeLanguage.map((phrase, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-background/30 border border-destructive/30">
                        <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0" />
                        <span className="text-foreground">"{phrase}"</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                  <CardHeader>
                    <CardTitle>Propaganda Patterns</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {budgetData.biasAnalysis.propaganda.map((pattern, index) => (
                      <div key={index} className="p-4 rounded-lg bg-background/30 border border-warning/30">
                        <p className="text-sm text-foreground">{pattern}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6 mt-6">
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardHeader>
                  <CardTitle>Budget Growth Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={budgetData.yearOverYear}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => formatCurrency(value)} />
                      <Tooltip 
                        formatter={(value, name) => [
                          name === 'budget' ? formatCurrency(value as number) : `${value}%`,
                          name === 'budget' ? 'Budget' : 'Growth'
                        ]}
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }} 
                      />
                      <Line type="monotone" dataKey="budget" stroke="hsl(var(--primary))" strokeWidth={3} name="budget" />
                      <Line type="monotone" dataKey="growth" stroke="hsl(var(--accent))" strokeWidth={2} name="growth" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="report" className="space-y-6 mt-6">
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Analysis Report</span>
                    <Button className="bg-gradient-primary hover:opacity-90">
                      <Download className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="prose prose-sm max-w-none text-foreground">
                    <h3 className="text-lg font-semibold text-foreground">Executive Summary</h3>
                    <p className="text-muted-foreground">
                      The analyzed budget document shows moderate bias levels with particular concerns around 
                      defense spending justification and transparency in allocation methodology. The document 
                      employs emotional language and selective statistics to support policy decisions.
                    </p>

                    <h4 className="text-base font-medium text-foreground mt-6">Key Findings</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Defense allocation (20%) uses emotional justification without clear threat assessment</li>
                      <li>• Healthcare and education funding appears balanced with proper evidence</li>
                      <li>• Infrastructure promises lack specific timelines and measurable outcomes</li>
                      <li>• Economic projections cherry-pick favorable statistics</li>
                    </ul>

                    <h4 className="text-base font-medium text-foreground mt-6">Recommendations</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Provide detailed justification for defense spending increases</li>
                      <li>• Include independent economic analysis and projections</li>
                      <li>• Add specific timelines and measurable outcomes for infrastructure projects</li>
                      <li>• Improve transparency in allocation methodology</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
};

export default BudgetAnalyzer;