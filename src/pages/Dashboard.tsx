import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BiasGauge } from '@/components/BiasGauge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Shield, FileText, Users, AlertTriangle, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const trendData = [
  { name: 'Jan', bias: 65, articles: 120 },
  { name: 'Feb', bias: 59, articles: 140 },
  { name: 'Mar', bias: 80, articles: 160 },
  { name: 'Apr', bias: 72, articles: 180 },
  { name: 'May', bias: 56, articles: 200 },
  { name: 'Jun', bias: 68, articles: 190 },
];

const categoryData = [
  { name: 'Politics', value: 45, color: 'hsl(var(--destructive))' },
  { name: 'Economy', value: 25, color: 'hsl(var(--warning))' },
  { name: 'Health', value: 20, color: 'hsl(var(--success))' },
  { name: 'Technology', value: 10, color: 'hsl(var(--primary))' },
];

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'Articles Analyzed', value: '2,847', change: '+12%', icon: FileText, color: 'text-primary' },
    { title: 'Avg Bias Score', value: '64', change: '-8%', icon: Shield, color: 'text-warning' },
    { title: 'Sources Monitored', value: '156', change: '+23%', icon: Users, color: 'text-success' },
    { title: 'Alerts Generated', value: '89', change: '+15%', icon: AlertTriangle, color: 'text-destructive' },
  ];

  const recentAlerts = [
    { id: 1, title: 'High bias detected in economic report', source: 'Financial News', time: '2 hours ago', severity: 'high' },
    { id: 2, title: 'Misleading health claims identified', source: 'Health Today', time: '4 hours ago', severity: 'medium' },
    { id: 3, title: 'Political article shows strong bias', source: 'News Central', time: '6 hours ago', severity: 'high' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Monitor bias trends and analysis overview</p>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-success" />
          <span className="text-sm font-medium text-success">All systems operational</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm font-medium text-success">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg bg-background/50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bias Trends Chart */}
        <Card className="lg:col-span-2 bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Bias Trends Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="bias" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Current Bias Score */}
        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardHeader>
            <CardTitle>Overall Bias Score</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <BiasGauge score={64} size="md" />
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Current media landscape bias level based on analyzed articles
            </p>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardHeader>
            <CardTitle>Bias by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="lg:col-span-2 bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Recent Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-4 p-4 rounded-lg bg-background/30 border border-border/30">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{alert.title}</h4>
                  <p className="text-sm text-muted-foreground">{alert.source} • {alert.time}</p>
                </div>
                <Badge className={
                  alert.severity === 'high' ? 'bg-destructive text-destructive-foreground' :
                  alert.severity === 'medium' ? 'bg-warning text-warning-foreground' :
                  'bg-success text-success-foreground'
                }>
                  {alert.severity}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;