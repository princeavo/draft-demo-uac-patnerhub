import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  TrendingUp, 
  Calendar, 
  Download,
  Filter,
  Users,
  DollarSign,
  Target,
  Award,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  RotateCcw
} from 'lucide-react';

interface ImpactAnalysisProps {
  onNavigate: (screen: string) => void;
}

const partnershipImpactData = [
  { name: 'Université de Montréal', impact: 92, budget: 50000, projects: 3, students: 45 },
  { name: 'École Polytechnique', impact: 78, budget: 75000, projects: 2, students: 32 },
  { name: 'HEC Montréal', impact: 95, budget: 60000, projects: 5, students: 67 },
  { name: 'Concordia University', impact: 85, budget: 40000, projects: 1, students: 15 }
];

const monthlyProgressData = [
  { month: 'Jan', partnerships: 2, projects: 4, budget: 120000, impact: 75 },
  { month: 'Fév', partnerships: 3, projects: 5, budget: 145000, impact: 78 },
  { month: 'Mar', partnerships: 3, projects: 7, budget: 180000, impact: 82 },
  { month: 'Avr', partnerships: 4, projects: 8, budget: 210000, impact: 84 },
  { month: 'Mai', partnerships: 4, projects: 9, budget: 225000, impact: 87 },
  { month: 'Jun', partnerships: 4, projects: 11, budget: 245000, impact: 89 }
];

const budgetDistributionData = [
  { name: 'Recherche', value: 45, amount: 112500, color: '#007A33' },
  { name: 'Formation', value: 30, amount: 75000, color: '#00BFFF' },
  { name: 'Innovation', value: 20, amount: 50000, color: '#FFD700' },
  { name: 'Administration', value: 5, amount: 12500, color: '#D21034' }
];

const projectTypesData = [
  { name: 'IA & Tech', projects: 6, success: 85 },
  { name: 'Blockchain', projects: 3, success: 70 },
  { name: 'Formation', projects: 8, success: 95 },
  { name: 'Recherche', projects: 4, success: 88 },
  { name: 'Innovation', projects: 2, success: 75 }
];

const studentParticipationData = [
  { name: 'Jan', participants: 45, satisfaction: 82 },
  { name: 'Fév', participants: 52, satisfaction: 84 },
  { name: 'Mar', participants: 61, satisfaction: 86 },
  { name: 'Avr', participants: 58, satisfaction: 88 },
  { name: 'Mai', participants: 74, satisfaction: 90 },
  { name: 'Jun', participants: 89, satisfaction: 92 }
];

const COLORS = ['#007A33', '#00BFFF', '#FFD700', '#D21034'];

export function ImpactAnalysis({ onNavigate }: ImpactAnalysisProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('overall');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');

  const exportReport = (format: 'pdf' | 'csv' | 'excel') => {
    // Mock export functionality
    console.log(`Exporting report as ${format}`);
  };

  const toggleOrientation = () => {
    setOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait');
  };

  const getKPIColor = (value: number, type: 'impact' | 'budget' | 'growth') => {
    if (type === 'impact' || type === 'growth') {
      if (value >= 90) return 'text-green-500';
      if (value >= 80) return 'text-ai-blue';
      if (value >= 70) return 'text-warning';
      return 'text-destructive';
    }
    return 'text-primary';
  };

  const averageImpact = Math.round(partnershipImpactData.reduce((acc, p) => acc + p.impact, 0) / partnershipImpactData.length);
  const totalBudget = partnershipImpactData.reduce((acc, p) => acc + p.budget, 0);
  const totalProjects = partnershipImpactData.reduce((acc, p) => acc + p.projects, 0);
  const totalStudents = partnershipImpactData.reduce((acc, p) => acc + p.students, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('dashboard')}
              className="w-9 h-9 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Analyse d'Impact</h1>
              <p className="text-sm text-muted-foreground">Période: {selectedPeriod === '6months' ? '6 derniers mois' : selectedPeriod}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleOrientation}
              className="w-9 h-9 p-0"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Controls */}
        <div className="flex space-x-3 overflow-x-auto pb-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">3 derniers mois</SelectItem>
              <SelectItem value="6months">6 derniers mois</SelectItem>
              <SelectItem value="1year">1 année</SelectItem>
              <SelectItem value="all">Tout temps</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedMetric} onValueChange={setSelectedMetric}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="overall">Vue d'ensemble</SelectItem>
              <SelectItem value="partnerships">Partenariats</SelectItem>
              <SelectItem value="projects">Projets</SelectItem>
              <SelectItem value="budget">Budget</SelectItem>
              <SelectItem value="students">Étudiants</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* KPI Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Impact Moyen</p>
                  <p className={`text-2xl font-bold ${getKPIColor(averageImpact, 'impact')}`}>
                    {averageImpact}%
                  </p>
                  <p className="text-xs text-green-500">+12% vs période précédente</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Budget Total</p>
                  <p className="text-2xl font-bold text-ai-blue">
                    {(totalBudget / 1000).toFixed(0)}K€
                  </p>
                  <p className="text-xs text-green-500">+8% vs période précédente</p>
                </div>
                <div className="w-12 h-12 bg-ai-blue/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-ai-blue" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Projets Actifs</p>
                  <p className="text-2xl font-bold text-warning">{totalProjects}</p>
                  <p className="text-xs text-green-500">+3 nouveaux ce mois</p>
                </div>
                <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Étudiants</p>
                  <p className="text-2xl font-bold text-green-500">{totalStudents}</p>
                  <p className="text-xs text-green-500">92% satisfaction</p>
                </div>
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview" className="text-xs">Vue d'ensemble</TabsTrigger>
              <TabsTrigger value="partnerships" className="text-xs">Partenariats</TabsTrigger>
              <TabsTrigger value="trends" className="text-xs">Tendances</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              {/* Budget Distribution */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Répartition du Budget</CardTitle>
                    <PieChartIcon className="w-5 h-5 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={`${orientation === 'landscape' ? 'flex items-center space-x-6' : ''}`}>
                    <div className={orientation === 'landscape' ? 'flex-shrink-0' : 'mb-4'}>
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={budgetDistributionData}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            dataKey="value"
                          >
                            {budgetDistributionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2 flex-1">
                      {budgetDistributionData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: item.color }}
                            ></div>
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{item.value}%</p>
                            <p className="text-xs text-muted-foreground">{item.amount.toLocaleString()}€</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Project Types Performance */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Performance par Type de Projet</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={orientation === 'landscape' ? 300 : 200}>
                    <BarChart data={projectTypesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Bar dataKey="success" fill="#007A33" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="partnerships" className="space-y-4">
              {/* Partnership Impact */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Impact par Partenariat</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {partnershipImpactData.map((partnership, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        className="p-3 bg-muted/30 rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{partnership.name}</h4>
                          <Badge className={`${getKPIColor(partnership.impact, 'impact')} bg-transparent border`}>
                            {partnership.impact}% impact
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground">Budget</p>
                            <p className="font-medium">{partnership.budget.toLocaleString()}€</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Projets</p>
                            <p className="font-medium">{partnership.projects}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Étudiants</p>
                            <p className="font-medium">{partnership.students}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trends" className="space-y-4">
              {/* Monthly Progress */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Évolution Mensuelle</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={orientation === 'landscape' ? 300 : 200}>
                    <LineChart data={monthlyProgressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Line 
                        type="monotone" 
                        dataKey="impact" 
                        stroke="#007A33" 
                        strokeWidth={3}
                        dot={{ fill: '#007A33', r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Student Participation */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Participation Étudiante</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={orientation === 'landscape' ? 300 : 200}>
                    <BarChart data={studentParticipationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Bar dataKey="participants" fill="#00BFFF" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Export Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Exporter le Rapport</CardTitle>
              <CardDescription>
                Choisissez le format d'exportation pour votre rapport d'analyse
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => exportReport('pdf')}
                  className="flex flex-col items-center space-y-1 h-auto py-3"
                >
                  <Download className="w-5 h-5" />
                  <span className="text-xs">PDF</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => exportReport('csv')}
                  className="flex flex-col items-center space-y-1 h-auto py-3"
                >
                  <Download className="w-5 h-5" />
                  <span className="text-xs">CSV</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => exportReport('excel')}
                  className="flex flex-col items-center space-y-1 h-auto py-3"
                >
                  <Download className="w-5 h-5" />
                  <span className="text-xs">Excel</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}