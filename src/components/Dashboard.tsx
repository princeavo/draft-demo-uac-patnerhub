import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { 
  Users, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  DollarSign, 
  Calendar,
  MessageCircle,
  Sparkles,
  Plus,
  Bell,
  Search,
  Settings,
  Moon,
  Sun,
  Target,
  Award,
  BarChart3,
  Briefcase,
  GraduationCap,
  BookOpen,
  BrainCircuit,
  Zap,
  Activity
} from 'lucide-react';

interface DashboardProps {
  userType: 'admin' | 'professor' | 'student';
  onNavigate: (screen: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const mockData = {
  partnerships: [
    { id: 1, name: 'Université de Montréal', status: 'active', progress: 85, budget: 50000, spent: 42500, aiScore: 92 },
    { id: 2, name: 'École Polytechnique', status: 'pending', progress: 30, budget: 75000, spent: 22500, aiScore: 78 },
    { id: 3, name: 'HEC Montréal', status: 'completed', progress: 100, budget: 60000, spent: 58000, aiScore: 95 },
  ],
  projects: [
    { id: 1, name: 'Projet Innovation IA', partnership: 'Université de Montréal', deadline: '2024-12-15', progress: 70, priority: 'high' },
    { id: 2, name: 'Recherche Blockchain', partnership: 'École Polytechnique', deadline: '2024-11-30', progress: 45, priority: 'medium' },
  ],
  notifications: [
    { id: 1, type: 'alert', message: 'Budget dépassé pour le projet Innovation IA', time: '2h', priority: 'high' },
    { id: 2, type: 'ai', message: 'Nouvelle recommandation IA disponible', time: '4h', priority: 'medium' },
    { id: 3, type: 'success', message: 'Projet Blockchain approuvé', time: '1j', priority: 'low' },
  ],
  aiInsights: [
    { title: 'Partenariat Recommandé', content: 'UQAM - Correspondance 94%', confidence: 94, type: 'opportunity' },
    { title: 'Optimisation Budget', content: 'Économie potentielle de 15%', confidence: 87, type: 'savings' },
    { title: 'Risque Détecté', content: 'Retard probable sur Blockchain', confidence: 78, type: 'warning' }
  ]
};

export function Dashboard({ userType, onNavigate, isDarkMode, onToggleDarkMode }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  const getUserInfo = () => {
    switch (userType) {
      case 'admin': return { name: 'Dr. Akpovo', role: 'Administrateur', avatar: '👨‍💼', color: 'bg-primary' };
      case 'professor': return { name: 'Prof. Koffi', role: 'Professeur', avatar: '👩‍🏫', color: 'bg-warning' };
      case 'student': return { name: 'Marina', role: 'Étudiante', avatar: '👩‍🎓', color: 'bg-ai-blue' };
      default: return { name: 'Utilisateur', role: 'Utilisateur', avatar: '👤', color: 'bg-muted' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-primary text-primary-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'completed': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle className="w-4 h-4 text-destructive" />;
      case 'success': return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'ai': return <Sparkles className="w-4 h-4 text-ai-blue animate-pulse-gentle" />;
      default: return <Bell className="w-4 h-4 text-ai-blue" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const userInfo = getUserInfo();
  const totalBudget = mockData.partnerships.reduce((acc, p) => acc + p.budget, 0);
  const totalSpent = mockData.partnerships.reduce((acc, p) => acc + p.spent, 0);
  const averageAiScore = Math.round(mockData.partnerships.reduce((acc, p) => acc + p.aiScore, 0) / mockData.partnerships.length);
  const unreadNotifications = mockData.notifications.filter(n => n.priority === 'high').length;

  return (
    <div className="min-h-screen bg-gradient-green-light geometric-pattern pb-20">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-primary/10 px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <motion.div
              className={`w-12 h-12 ${userInfo.color} rounded-2xl flex items-center justify-center relative overflow-hidden`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 geometric-pattern opacity-20"></div>
              <span className="text-xl relative z-10">{userInfo.avatar}</span>
            </motion.div>
            <div>
              <h1 className="text-lg font-bold text-primary">UAC PartnerHub</h1>
              <p className="text-sm text-muted-foreground">
                {getGreeting()}, {userInfo.name}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleDarkMode}
              className="w-9 h-9 p-0 hover:bg-primary/10"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('notifications')}
              className="w-9 h-9 p-0 relative hover:bg-primary/10"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full animate-notification-pulse flex items-center justify-center">
                  <span className="text-xs text-white font-medium">{unreadNotifications}</span>
                </div>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('settings')}
              className="w-9 h-9 p-0 hover:bg-primary/10"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Enhanced Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-green rounded-xl opacity-10"></div>
          <div className="relative bg-white/90 backdrop-blur-sm rounded-xl border border-primary/20 p-1">
            <div className="flex items-center space-x-3 px-3 py-2">
              <Search className="w-4 h-4 text-primary" />
              <input
                type="text"
                placeholder="Rechercher partenariats, projets, insights IA..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-sm placeholder-muted-foreground"
              />
              <Button size="sm" variant="ghost" className="w-6 h-6 p-0">
                <BrainCircuit className="w-4 h-4 text-ai-blue" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Enhanced KPI Cards */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Partenariats</p>
                    <motion.p 
                      className="text-2xl font-bold text-primary"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                    >
                      {mockData.partnerships.length}
                    </motion.p>
                    <p className="text-xs text-success">+2 ce mois</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center animate-floating">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Score IA Moyen</p>
                    <motion.p 
                      className="text-2xl font-bold text-ai-blue"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4, type: "spring" }}
                    >
                      {averageAiScore}%
                    </motion.p>
                    <p className="text-xs text-success">+5% vs dernière période</p>
                  </div>
                  <div className="w-12 h-12 bg-ai-blue/10 rounded-xl flex items-center justify-center animate-floating" style={{ animationDelay: '0.5s' }}>
                    <Sparkles className="w-6 h-6 text-ai-blue animate-pulse-gentle" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Budget Total</p>
                    <motion.p 
                      className="text-2xl font-bold text-warning"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: "spring" }}
                    >
                      {(totalBudget / 1000).toFixed(0)}K€
                    </motion.p>
                    <p className="text-xs text-muted-foreground">
                      {((totalSpent / totalBudget) * 100).toFixed(0)}% utilisé
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center animate-floating" style={{ animationDelay: '1s' }}>
                    <DollarSign className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Projets Actifs</p>
                    <motion.p 
                      className="text-2xl font-bold text-success"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, type: "spring" }}
                    >
                      {mockData.projects.length}
                    </motion.p>
                    <p className="text-xs text-success">87% de réussite</p>
                  </div>
                  <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center animate-floating" style={{ animationDelay: '1.5s' }}>
                    <TrendingUp className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* AI Insights Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg bg-gradient-to-r from-ai-blue/5 to-ai-blue/10 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <BrainCircuit className="w-5 h-5 text-ai-blue animate-pulse-gentle" />
                <CardTitle className="text-lg">Insights IA en Temps Réel</CardTitle>
                <Badge variant="secondary" className="bg-ai-blue/20 text-ai-blue border-ai-blue/30">
                  Live
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockData.aiInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="p-3 bg-white/60 rounded-lg hover:bg-white/80 transition-all cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{insight.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{insight.content}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        insight.confidence >= 90 ? 'bg-success' : 
                        insight.confidence >= 80 ? 'bg-ai-blue' : 'bg-warning'
                      }`}></div>
                      <span className="text-xs font-medium text-ai-blue">{insight.confidence}%</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('ai-recommendations')}
                className="w-full mt-2 text-ai-blue hover:bg-ai-blue/10"
              >
                <Zap className="w-4 h-4 mr-2" />
                Voir toutes les recommandations IA
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Partnerships */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Partenariats Actifs</CardTitle>
                <Button
                  size="sm"
                  onClick={() => onNavigate('partnerships')}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockData.partnerships.slice(0, 2).map((partnership, index) => (
                <motion.div
                  key={partnership.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-4 bg-muted/30 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{partnership.name}</h4>
                    <Badge className={getStatusColor(partnership.status)}>
                      {partnership.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progression</span>
                      <span>{partnership.progress}%</span>
                    </div>
                    <Progress value={partnership.progress} className="h-2" />
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Budget: {partnership.budget.toLocaleString()}€</span>
                      <span>Dépensé: {partnership.spent.toLocaleString()}€</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('partnerships')}
                className="w-full mt-2"
              >
                Voir tous les partenariats
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Notifications Récentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockData.notifications.slice(0, 3).map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg"
                >
                  {getNotificationIcon(notification.type)}
                  <div className="flex-1">
                    <p className="text-sm">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">Il y a {notification.time}</p>
                  </div>
                </motion.div>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('notifications')}
                className="w-full mt-2"
              >
                Voir toutes les notifications
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center space-y-2 transition-smooth hover:shadow-lg"
            onClick={() => onNavigate('projects')}
          >
            <Calendar className="w-6 h-6 text-primary" />
            <span>Projets</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center space-y-2 transition-smooth hover:shadow-lg"
            onClick={() => onNavigate('collaboration')}
          >
            <MessageCircle className="w-6 h-6 text-ai-blue" />
            <span>Collaboration</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center space-y-2 transition-smooth hover:shadow-lg"
            onClick={() => onNavigate('impact-analysis')}
          >
            <TrendingUp className="w-6 h-6 text-warning" />
            <span>Analyse Impact</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto p-4 flex flex-col items-center space-y-2 transition-smooth hover:shadow-lg"
            onClick={() => onNavigate('budget-tracking')}
          >
            <DollarSign className="w-6 h-6 text-green-500" />
            <span>Budget</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}