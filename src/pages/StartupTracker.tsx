import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BiasGauge } from '@/components/BiasGauge';
import { 
  DollarSign, 
  TrendingUp, 
  Building, 
  Search, 
  Filter,
  ExternalLink,
  AlertTriangle,
  Users,
  Calendar,
  Target
} from 'lucide-react';

interface StartupData {
  id: string;
  name: string;
  industry: string;
  stage: string;
  funding: {
    amount: number;
    round: string;
    date: string;
    investors: string[];
  };
  valuation: number;
  biasScore: number;
  mediaAnalysis: {
    articlesAnalyzed: number;
    hypeScore: number;
    manipulationFlags: string[];
  };
  description: string;
  website: string;
}

const StartupTracker: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedStage, setSelectedStage] = useState('all');

  const mockStartups: StartupData[] = [
    {
      id: '1',
      name: 'TechVision AI',
      industry: 'Artificial Intelligence',
      stage: 'Series B',
      funding: {
        amount: 75000000,
        round: 'Series B',
        date: '2024-01-10',
        investors: ['Sequoia Capital', 'Andreessen Horowitz', 'Google Ventures']
      },
      valuation: 500000000,
      biasScore: 78,
      mediaAnalysis: {
        articlesAnalyzed: 23,
        hypeScore: 82,
        manipulationFlags: [
          'Exaggerated market size claims',
          'Vague technology descriptions',
          'Celebrity endorsement emphasis'
        ]
      },
      description: 'Revolutionary AI platform that transforms business operations',
      website: 'https://techvision.ai'
    },
    {
      id: '2',
      name: 'GreenEnergy Solutions',
      industry: 'Clean Energy',
      stage: 'Series A',
      funding: {
        amount: 25000000,
        round: 'Series A',
        date: '2024-01-08',
        investors: ['Kleiner Perkins', 'Energy Impact Partners']
      },
      valuation: 120000000,
      biasScore: 34,
      mediaAnalysis: {
        articlesAnalyzed: 15,
        hypeScore: 41,
        manipulationFlags: [
          'Conservative projections',
          'Transparent technology explanation'
        ]
      },
      description: 'Sustainable energy storage solutions for commercial applications',
      website: 'https://greenenergy.com'
    },
    {
      id: '3',
      name: 'HealthConnect',
      industry: 'Healthcare',
      stage: 'Seed',
      funding: {
        amount: 8000000,
        round: 'Seed',
        date: '2024-01-05',
        investors: ['First Round Capital', 'Healthtech Capital']
      },
      valuation: 40000000,
      biasScore: 45,
      mediaAnalysis: {
        articlesAnalyzed: 12,
        hypeScore: 38,
        manipulationFlags: [
          'FDA approval timeline optimism',
          'Patient testimonial emphasis'
        ]
      },
      description: 'Digital health platform connecting patients with specialists',
      website: 'https://healthconnect.io'
    },
    {
      id: '4',
      name: 'CryptoMax Exchange',
      industry: 'Fintech',
      stage: 'Series C',
      funding: {
        amount: 150000000,
        round: 'Series C',
        date: '2024-01-03',
        investors: ['Tiger Global', 'Paradigm', 'Coinbase Ventures']
      },
      valuation: 2000000000,
      biasScore: 89,
      mediaAnalysis: {
        articlesAnalyzed: 45,
        hypeScore: 95,
        manipulationFlags: [
          'Unrealistic growth projections',
          'Market manipulation language',
          'FOMO-inducing messaging',
          'Regulatory risk downplaying'
        ]
      },
      description: 'Next-generation cryptocurrency exchange with advanced trading features',
      website: 'https://cryptomax.exchange'
    }
  ];

  const industries = ['all', 'Artificial Intelligence', 'Clean Energy', 'Healthcare', 'Fintech', 'E-commerce', 'Biotech'];
  const stages = ['all', 'Seed', 'Series A', 'Series B', 'Series C', 'IPO'];

  const filteredStartups = mockStartups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || startup.industry === selectedIndustry;
    const matchesStage = selectedStage === 'all' || startup.stage === selectedStage;
    return matchesSearch && matchesIndustry && matchesStage;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount);
  };

  const getBiasLevel = (score: number) => {
    if (score <= 30) return { level: 'Low', color: 'bg-success text-success-foreground' };
    if (score <= 60) return { level: 'Medium', color: 'bg-warning text-warning-foreground' };
    return { level: 'High', color: 'bg-destructive text-destructive-foreground' };
  };

  const getHypeLevel = (score: number) => {
    if (score <= 40) return { level: 'Realistic', color: 'bg-success text-success-foreground' };
    if (score <= 70) return { level: 'Moderate', color: 'bg-warning text-warning-foreground' };
    return { level: 'Excessive', color: 'bg-destructive text-destructive-foreground' };
  };

  const totalFunding = mockStartups.reduce((sum, startup) => sum + startup.funding.amount, 0);
  const averageBias = mockStartups.reduce((sum, startup) => sum + startup.biasScore, 0) / mockStartups.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Startup Tracker</h1>
        <p className="text-muted-foreground">Monitor funding rounds and detect hype in startup announcements</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Funding</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(totalFunding)}</p>
              </div>
              <DollarSign className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Startups Tracked</p>
                <p className="text-2xl font-bold text-foreground">{mockStartups.length}</p>
              </div>
              <Building className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Bias Score</p>
                <p className="text-2xl font-bold text-foreground">{Math.round(averageBias)}</p>
                <Badge className={getBiasLevel(averageBias).color}>
                  {getBiasLevel(averageBias).level}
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
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-success">+3 new rounds</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search startups, descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50 border-border/50"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger className="w-40 bg-background/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry === 'all' ? 'All Industries' : industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedStage} onValueChange={setSelectedStage}>
                <SelectTrigger className="w-32 bg-background/50 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {stages.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage === 'all' ? 'All Stages' : stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Startup Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStartups.map((startup) => (
          <Card key={startup.id} className="group bg-gradient-card border-border/50 backdrop-blur-sm shadow-card hover:shadow-elegant transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {startup.name}
                  </CardTitle>
                  <p className="text-muted-foreground mt-1">{startup.description}</p>
                </div>
                <BiasGauge score={startup.biasScore} size="sm" />
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Funding Info */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-background/30 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Funding Round</p>
                  <p className="font-semibold text-foreground">{formatCurrency(startup.funding.amount)}</p>
                  <Badge variant="outline" className="mt-1 text-xs">
                    {startup.funding.round}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valuation</p>
                  <p className="font-semibold text-foreground">{formatCurrency(startup.valuation)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(startup.funding.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Industry & Stage */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    {startup.industry}
                  </Badge>
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    {startup.stage}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {startup.funding.investors.length} investors
                  </span>
                </div>
              </div>

              {/* Media Analysis */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-foreground">Media Analysis</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Hype Level:</span>
                    <Badge className={getHypeLevel(startup.mediaAnalysis.hypeScore).color}>
                      {getHypeLevel(startup.mediaAnalysis.hypeScore).level}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {startup.mediaAnalysis.articlesAnalyzed} articles
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {startup.mediaAnalysis.hypeScore}% hype score
                    </span>
                  </div>
                </div>

                {startup.mediaAnalysis.manipulationFlags.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Detected Issues:</p>
                    {startup.mediaAnalysis.manipulationFlags.slice(0, 2).map((flag, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{flag}</span>
                      </div>
                    ))}
                    {startup.mediaAnalysis.manipulationFlags.length > 2 && (
                      <p className="text-xs text-muted-foreground">
                        +{startup.mediaAnalysis.manipulationFlags.length - 2} more issues
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Investors */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Key Investors:</p>
                <div className="flex flex-wrap gap-2">
                  {startup.funding.investors.slice(0, 3).map((investor, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {investor}
                    </Badge>
                  ))}
                  {startup.funding.investors.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{startup.funding.investors.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-border/30">
                <Button variant="ghost" size="sm" asChild>
                  <a href={startup.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                    <ExternalLink className="w-4 h-4" />
                    Visit Site
                  </a>
                </Button>
                <Button variant="outline" size="sm">
                  View Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StartupTracker;