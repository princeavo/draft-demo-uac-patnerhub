import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  DollarSign, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calendar,
  PieChart as PieChartIcon,
  BarChart3,
  Eye,
  Download,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

interface BudgetTrackingProps {
  onNavigate: (screen: string) => void;
}

const projectBudgets = [
  {
    id: 1,
    name: 'Projet Innovation IA',
    partnership: 'Université de Montréal',
    totalBudget: 35000,
    spent: 31500,
    remaining: 3500,
    status: 'warning',
    category: 'Recherche',
    startDate: '2024-02-01',
    endDate: '2024-12-15',
    monthlyBurn: 4200,
    forecasted: 33600,
    expenses: [
      { category: 'Personnel', amount: 18000, percentage: 57 },
      { category: 'Équipement', amount: 8500, percentage: 27 },
      { category: 'Formation', amount: 3000, percentage: 10 },
      { category: 'Autres', amount: 2000, percentage: 6 }
    ]
  },
  {
    id: 2,
    name: 'Recherche Blockchain',
    partnership: 'École Polytechnique',
    totalBudget: 50000,
    spent: 22500,
    remaining: 27500,
    status: 'good',
    category: 'Innovation',
    startDate: '2024-01-15',
    endDate: '2024-11-30',
    monthlyBurn: 3750,
    forecasted: 45000,
    expenses: [
      { category: 'Personnel', amount: 15000, percentage: 67 },
      { category: 'Équipement', amount: 4500, percentage: 20 },
      { category: 'Logiciels', amount: 2000, percentage: 9 },
      { category: 'Autres', amount: 1000, percentage: 4 }
    ]
  },
  {
    id: 3,
    name: 'Formation Entrepreneuriat',
    partnership: 'HEC Montréal',
    totalBudget: 25000,
    spent: 24800,
    remaining: 200,
    status: 'completed',
    category: 'Formation',
    startDate: '2023-09-01',
    endDate: '2024-06-30',
    monthlyBurn: 0,
    forecasted: 24800,
    expenses: [
      { category: 'Formateurs', amount: 15000, percentage: 60 },
      { category: 'Matériel', amount: 6000, percentage: 24 },
      { category: 'Plateforme', amount: 2800, percentage: 11 },
      { category: 'Autres', amount: 1000, percentage: 4 }
    ]
  },
  {
    id: 4,
    name: 'Santé Numérique',
    partnership: 'Concordia University',
    totalBudget: 40000,
    spent: 2000,
    remaining: 38000,
    status: 'good',
    category: 'Recherche',
    startDate: '2024-06-01',
    endDate: '2025-05-31',
    monthlyBurn: 3200,
    forecasted: 38400,
    expenses: [
      { category: 'Planning', amount: 2000, percentage: 100 },
      { category: 'Personnel', amount: 0, percentage: 0 },
      { category: 'Équipement', amount: 0, percentage: 0 },
      { category: 'Autres', amount: 0, percentage: 0 }
    ]
  }
];

const monthlyBudgetTrend = [
  { month: 'Jan', planned: 85000, actual: 82000, variance: -3000 },
  { month: 'Fév', planned: 90000, actual: 87500, variance: -2500 },
  { month: 'Mar', planned: 95000, actual: 98000, variance: 3000 },
  { month: 'Avr', planned: 100000, actual: 95000, variance: -5000 },
  { month: 'Mai', planned: 105000, actual: 108000, variance: 3000 },
  { month: 'Jun', planned: 110000, actual: 106000, variance: -4000 }
];

const budgetByCategory = [
  { name: 'Personnel', value: 45, amount: 112500, color: '#007A33' },
  { name: 'Équipement', value: 25, amount: 62500, color: '#00BFFF' },
  { name: 'Formation', value: 15, amount: 37500, color: '#FFD700' },
  { name: 'Logiciels', value: 10, amount: 25000, color: '#D21034' },
  { name: 'Autres', value: 5, amount: 12500, color: '#9333EA' }
];

const upcomingExpenses = [
  { name: 'Équipement serveur', amount: 8500, dueDate: '2024-11-20', project: 'Projet Innovation IA', priority: 'high' },
  { name: 'Formation équipe', amount: 3200, dueDate: '2024-11-25', project: 'Recherche Blockchain', priority: 'medium' },
  { name: 'Licence logiciel', amount: 1800, dueDate: '2024-12-01', project: 'Santé Numérique', priority: 'low' },
  { name: 'Consultant externe', amount: 5000, dueDate: '2024-12-10', project: 'Projet Innovation IA', priority: 'high' }
];

export function BudgetTracking({ onNavigate }: BudgetTrackingProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [selectedProject, setSelectedProject] = useState<typeof projectBudgets[0] | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-500 text-white';
      case 'warning': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'completed': return 'bg-primary text-primary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'good': return 'Bon';
      case 'warning': return 'Attention';
      case 'critical': return 'Critique';
      case 'completed': return 'Terminé';
      default: return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const calculateBudgetHealth = (spent: number, total: number) => {
    const percentage = (spent / total) * 100;
    if (percentage > 90) return 'critical';
    if (percentage > 75) return 'warning';
    return 'good';
  };

  const totalBudget = projectBudgets.reduce((acc, project) => acc + project.totalBudget, 0);
  const totalSpent = projectBudgets.reduce((acc, project) => acc + project.spent, 0);
  const totalRemaining = totalBudget - totalSpent;
  const overallPercentage = (totalSpent / totalBudget) * 100;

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
              <h1 className="text-lg font-semibold">Suivi Budgétaire</h1>
              <p className="text-sm text-muted-foreground">
                {overallPercentage.toFixed(1)}% du budget utilisé
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode(viewMode === 'overview' ? 'detailed' : 'overview')}
              className="w-9 h-9 p-0"
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Period Selector */}
        <div className="flex space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Période actuelle</SelectItem>
              <SelectItem value="quarterly">Trimestriel</SelectItem>
              <SelectItem value="annual">Annuel</SelectItem>
              <SelectItem value="custom">Personnalisé</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Budget Overview */}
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
                  <p className="text-sm text-muted-foreground">Budget Total</p>
                  <p className="text-2xl font-bold text-primary">
                    {(totalBudget / 1000).toFixed(0)}K€
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {projectBudgets.length} projets actifs
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Dépensé</p>
                  <p className="text-2xl font-bold text-ai-blue">
                    {(totalSpent / 1000).toFixed(0)}K€
                  </p>
                  <p className="text-xs text-green-500">
                    {overallPercentage.toFixed(1)}% utilisé
                  </p>
                </div>
                <div className="w-12 h-12 bg-ai-blue/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-ai-blue" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Restant</p>
                  <p className="text-2xl font-bold text-green-500">
                    {(totalRemaining / 1000).toFixed(0)}K€
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {(100 - overallPercentage).toFixed(1)}% disponible
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Alertes</p>
                  <p className="text-2xl font-bold text-warning">
                    {projectBudgets.filter(p => calculateBudgetHealth(p.spent, p.totalBudget) !== 'good').length}
                  </p>
                  <p className="text-xs text-warning">Projets à surveiller</p>
                </div>
                <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Budget Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Répartition Budgétaire</CardTitle>
                <PieChartIcon className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-6">
                <div className="flex-shrink-0">
                  <ResponsiveContainer width={200} height={200}>
                    <PieChart>
                      <Pie
                        data={budgetByCategory}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        {budgetByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 flex-1">
                  {budgetByCategory.map((item, index) => (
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
        </motion.div>

        {/* Project Budgets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Budgets par Projet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {projectBudgets.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="p-4 bg-muted/30 rounded-lg cursor-pointer hover:shadow-md transition-smooth"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold">{project.name}</h4>
                        <p className="text-sm text-muted-foreground">{project.partnership}</p>
                      </div>
                      <Badge className={getStatusColor(calculateBudgetHealth(project.spent, project.totalBudget))}>
                        {getStatusText(calculateBudgetHealth(project.spent, project.totalBudget))}
                      </Badge>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Budget utilisé</span>
                        <span>{((project.spent / project.totalBudget) * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={(project.spent / project.totalBudget) * 100} />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Dépensé: {project.spent.toLocaleString()}€</span>
                        <span>Total: {project.totalBudget.toLocaleString()}€</span>
                      </div>
                    </div>

                    {/* Forecast */}
                    {project.status !== 'completed' && (
                      <div className="flex items-center justify-between p-2 bg-ai-blue/5 rounded-lg">
                        <span className="text-sm text-ai-blue">Prévision fin projet:</span>
                        <span className="text-sm font-medium">{project.forecasted.toLocaleString()}€</span>
                      </div>
                    )}

                    {/* Budget Health Alert */}
                    {calculateBudgetHealth(project.spent, project.totalBudget) === 'warning' && (
                      <div className="flex items-center space-x-2 p-2 bg-warning/10 rounded-lg">
                        <AlertTriangle className="w-4 h-4 text-warning" />
                        <span className="text-sm text-warning">Attention: 90% du budget utilisé</span>
                      </div>
                    )}

                    {calculateBudgetHealth(project.spent, project.totalBudget) === 'critical' && (
                      <div className="flex items-center space-x-2 p-2 bg-destructive/10 rounded-lg">
                        <XCircle className="w-4 h-4 text-destructive" />
                        <span className="text-sm text-destructive">Critique: Budget dépassé</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Expenses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-warning" />
                <CardTitle className="text-lg">Dépenses Prévues</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingExpenses.map((expense, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium">{expense.name}</h4>
                      <Badge className={getPriorityColor(expense.priority)}>
                        {expense.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{expense.project}</p>
                    <p className="text-xs text-muted-foreground">
                      Échéance: {new Date(expense.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{expense.amount.toLocaleString()}€</p>
                    <p className="text-xs text-muted-foreground">
                      {Math.ceil((new Date(expense.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} jours
                    </p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Monthly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Tendance Mensuelle</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={monthlyBudgetTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Line 
                    type="monotone" 
                    dataKey="planned" 
                    stroke="#007A33" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Planifié"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#00BFFF" 
                    strokeWidth={3}
                    name="Réel"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}