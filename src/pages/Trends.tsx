import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Filter,
  AlertTriangle,
  Activity,
  Zap
} from 'lucide-react';

const Trends: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('bias-score');

  const biasTimeData = [
    { date: 'Jan 2024', politics: 82, finance: 65, health: 45, tech: 32, overall: 56 },
    { date: 'Feb 2024', politics: 78, finance: 71, health: 38, tech: 28, overall: 54 },
    { date: 'Mar 2024', politics: 89, finance: 68, health: 42, tech: 35, overall: 59 },
    { date: 'Apr 2024', politics: 85, finance: 73, health: 39, tech: 31, overall: 57 },
    { date: 'May 2024', politics: 91, finance: 69, health: 44, tech: 29, overall: 58 },
    { date: 'Jun 2024', politics: 87, finance: 66, health: 41, tech: 33, overall: 57 },
  ];

  const manipulationTechniques = [
    { name: 'Emotional Appeal', value: 35, trend: '+12%', color: 'hsl(var(--destructive))' },
    { name: 'False Authority', value: 28, trend: '+8%', color: 'hsl(var(--warning))' },
    { name: 'Bandwagon', value: 22, trend: '-3%', color: 'hsl(var(--accent))' },
    { name: 'Strawman', value: 15, trend: '+15%', color: 'hsl(var(--primary))' },
  ];

  const eventCorrelations = [
    {
      event: 'Election Period',
      dateRange: 'Mar - Apr 2024',
      biasIncrease: '+24%',
      primaryCategory: 'Politics',
      impact: 'high'
    },
    {
      event: 'Market Volatility',
      dateRange: 'Feb 2024',
      biasIncrease: '+18%',
      primaryCategory: 'Finance',
      impact: 'medium'
    },
    {
      event: 'Health Crisis',
      dateRange: 'Jan 2024',
      biasIncrease: '+31%',
      primaryCategory: 'Health',
      impact: 'high'
    }
  ];

  const weeklyPatterns = [
    { day: 'Monday', morning: 45, afternoon: 62, evening: 58 },
    { day: 'Tuesday', morning: 52, afternoon: 68, evening: 61 },
    { day: 'Wednesday', morning: 48, afternoon: 71, evening: 64 },
    { day: 'Thursday', morning: 51, afternoon: 69, evening: 59 },
    { day: 'Friday', morning: 58, afternoon: 75, evening: 66 },
    { day: 'Saturday', morning: 42, afternoon: 55, evening: 62 },
    { day: 'Sunday', morning: 39, afternoon: 51, evening: 58 },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Bias Trends</h1>
          <p className="text-muted-foreground">Analyze bias patterns and correlations over time</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40 bg-background/50 border-border/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">3 Months</SelectItem>
              <SelectItem value="6months">6 Months</SelectItem>
              <SelectItem value="1year">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-gradient-primary hover:opacity-90">
            <Calendar className="w-4 h-4 mr-2" />
            Custom Range
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Bias Score</p>
                <p className="text-2xl font-bold text-foreground">57.2</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingDown className="w-4 h-4 text-success" />
                  <span className="text-success font-medium">-2.4%</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-primary/20">
                <Activity className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Peak Events</p>
                <p className="text-2xl font-bold text-foreground">8</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-warning" />
                  <span className="text-warning font-medium">+3</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-warning/20">
                <AlertTriangle className="w-6 h-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sources Analyzed</p>
                <p className="text-2xl font-bold text-foreground">2,847</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-success font-medium">+156</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-success/20">
                <Zap className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Volatility Index</p>
                <p className="text-2xl font-bold text-foreground">0.73</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-destructive" />
                  <span className="text-destructive font-medium">+0.12</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-destructive/20">
                <TrendingUp className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overtime" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overtime">Over Time</TabsTrigger>
          <TabsTrigger value="categories">By Category</TabsTrigger>
          <TabsTrigger value="events">Event Correlation</TabsTrigger>
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
        </TabsList>

        <TabsContent value="overtime" className="space-y-6 mt-6">
          <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Bias Score Trends</span>
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bias-score">Bias Score</SelectItem>
                    <SelectItem value="manipulation">Manipulation</SelectItem>
                    <SelectItem value="volume">Article Volume</SelectItem>
                  </SelectContent>
                </Select>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={biasTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line type="monotone" dataKey="politics" stroke="hsl(var(--destructive))" strokeWidth={3} name="Politics" />
                  <Line type="monotone" dataKey="finance" stroke="hsl(var(--warning))" strokeWidth={3} name="Finance" />
                  <Line type="monotone" dataKey="health" stroke="hsl(var(--success))" strokeWidth={3} name="Health" />
                  <Line type="monotone" dataKey="tech" stroke="hsl(var(--primary))" strokeWidth={3} name="Technology" />
                  <Line type="monotone" dataKey="overall" stroke="hsl(var(--accent))" strokeWidth={4} name="Overall" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardHeader>
                <CardTitle>Manipulation Techniques</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={manipulationTechniques}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {manipulationTechniques.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-3">
                  {manipulationTechniques.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background/30">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="font-medium text-foreground">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">{item.value}%</span>
                        <Badge className={item.trend.startsWith('+') ? 'bg-destructive/20 text-destructive' : 'bg-success/20 text-success'}>
                          {item.trend}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardHeader>
                <CardTitle>Category Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={biasTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="politics" fill="hsl(var(--destructive))" name="Politics" />
                    <Bar dataKey="finance" fill="hsl(var(--warning))" name="Finance" />
                    <Bar dataKey="health" fill="hsl(var(--success))" name="Health" />
                    <Bar dataKey="tech" fill="hsl(var(--primary))" name="Technology" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6 mt-6">
          <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
            <CardHeader>
              <CardTitle>Event-Bias Correlations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {eventCorrelations.map((event, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/30 bg-background/20">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{event.event}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{event.dateRange}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Primary Category:</span>
                          <Badge variant="outline">{event.primaryCategory}</Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Bias Increase:</span>
                          <span className="font-medium text-destructive">{event.biasIncrease}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className={getImpactColor(event.impact)}>
                      {event.impact} impact
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6 mt-6">
          <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
            <CardHeader>
              <CardTitle>Weekly Bias Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={weeklyPatterns}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="morning" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="afternoon" stackId="1" stroke="hsl(var(--warning))" fill="hsl(var(--warning))" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="evening" stackId="1" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive))" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Trends;