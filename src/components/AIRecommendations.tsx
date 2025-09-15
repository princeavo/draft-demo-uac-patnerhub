import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Sparkles, 
  TrendingUp, 
  Users, 
  DollarSign,
  Calendar,
  Target,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  RefreshCw,
  BookOpen,
  Building,
  Award
} from 'lucide-react';

interface AIRecommendationsProps {
  onNavigate: (screen: string) => void;
}

const mockRecommendations = [
  {
    id: 1,
    type: 'partnership',
    title: 'Nouveau partenariat UQAM',
    description: 'Opportunité de collaboration en intelligence artificielle appliquée à l\'éducation',
    confidence: 94,
    impact: 'high',
    category: 'opportunity',
    estimatedBenefit: '25% d\'augmentation des résultats',
    estimatedCost: '45,000€',
    timeline: '6 mois',
    keyPoints: [
      'Expertise complémentaire en IA',
      'Accès à des laboratoires spécialisés',
      'Possibilité de co-financement',
      'Synergies avec projets existants'
    ],
    reasoning: 'L\'analyse de vos partenariats passés montre une forte compatibilité avec l\'UQAM dans le domaine de l\'IA éducative.',
    actionRequired: 'Prendre contact avec Dr. Sophie Laroche',
    status: 'new',
    priority: 'high',
    tags: ['IA', 'Éducation', 'Recherche']
  },
  {
    id: 2,
    type: 'optimization',
    title: 'Optimisation budget Projet Innovation IA',
    description: 'Réallocation recommandée du budget pour maximiser l\'efficacité',
    confidence: 87,
    impact: 'medium',
    category: 'improvement',
    estimatedBenefit: '15% d\'économies',
    estimatedCost: 'Aucun coût supplémentaire',
    timeline: '2 semaines',
    keyPoints: [
      'Réduction des coûts de formation externe',
      'Utilisation des ressources internes',
      'Réallocation vers l\'équipement',
      'Optimisation des délais'
    ],
    reasoning: 'L\'analyse des dépenses révèle des inefficacités dans l\'allocation actuelle des ressources.',
    actionRequired: 'Réviser le plan budgétaire avec l\'équipe',
    status: 'pending',
    priority: 'medium',
    tags: ['Budget', 'Optimisation', 'Efficacité']
  },
  {
    id: 3,
    type: 'risk',
    title: 'Alerte retard Recherche Blockchain',
    description: 'Risque de dépassement d\'échéance détecté',
    confidence: 78,
    impact: 'high',
    category: 'warning',
    estimatedBenefit: 'Éviter 30 jours de retard',
    estimatedCost: '8,000€ de ressources supplémentaires',
    timeline: 'Action immédiate',
    keyPoints: [
      'Goulot d\'étranglement identifié',
      'Ressources sous-allouées',
      'Dépendances critiques',
      'Impact sur autres projets'
    ],
    reasoning: 'Le rythme actuel de progression ne permettra pas de respecter l\'échéance prévue.',
    actionRequired: 'Augmenter les ressources ou réviser l\'échéance',
    status: 'urgent',
    priority: 'high',
    tags: ['Risque', 'Délai', 'Ressources']
  },
  {
    id: 4,
    type: 'collaboration',
    title: 'Équipe multidisciplinaire suggérée',
    description: 'Formation d\'une équipe avec HEC et Polytechnique',
    confidence: 91,
    impact: 'high',
    category: 'opportunity',
    estimatedBenefit: 'Résultats 40% plus innovants',
    estimatedCost: '12,000€ de coordination',
    timeline: '3 mois',
    keyPoints: [
      'Compétences complémentaires',
      'Perspectives variées',
      'Réseau élargi',
      'Innovation accrue'
    ],
    reasoning: 'Les projets collaboratifs inter-établissements montrent des résultats supérieurs.',
    actionRequired: 'Organiser une rencontre tripartite',
    status: 'new',
    priority: 'medium',
    tags: ['Collaboration', 'Innovation', 'Équipe']
  },
  {
    id: 5,
    type: 'funding',
    title: 'Opportunité de financement européen',
    description: 'Appel à projets Horizon Europe ouvert',
    confidence: 73,
    impact: 'high',
    category: 'opportunity',
    estimatedBenefit: '200,000€ de financement potentiel',
    estimatedCost: '15,000€ de préparation',
    timeline: '6 semaines (date limite)',
    keyPoints: [
      'Critères de correspondance élevés',
      'Consortium déjà identifié',
      'Historique de succès',
      'Impact européen'
    ],
    reasoning: 'Vos projets précédents correspondent parfaitement aux priorités du programme Horizon Europe.',
    actionRequired: 'Préparer la candidature avant le 15 décembre',
    status: 'new',
    priority: 'high',
    tags: ['Financement', 'Europe', 'Recherche']
  }
];

export function AIRecommendations({ onNavigate }: AIRecommendationsProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [recommendations, setRecommendations] = useState(mockRecommendations);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'partnership': return <Building className="w-4 h-4" />;
      case 'optimization': return <TrendingUp className="w-4 h-4" />;
      case 'risk': return <XCircle className="w-4 h-4" />;
      case 'collaboration': return <Users className="w-4 h-4" />;
      case 'funding': return <DollarSign className="w-4 h-4" />;
      default: return <Lightbulb className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'partnership': return 'text-primary bg-primary/10';
      case 'optimization': return 'text-ai-blue bg-ai-blue/10';
      case 'risk': return 'text-destructive bg-destructive/10';
      case 'collaboration': return 'text-warning bg-warning/10';
      case 'funding': return 'text-green-500 bg-green-500/10';
      default: return 'text-muted-foreground bg-muted/50';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-ai-blue text-ai-blue-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'urgent': return 'bg-destructive text-destructive-foreground animate-pulse-gentle';
      case 'applied': return 'bg-green-500 text-white';
      case 'dismissed': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-500';
    if (confidence >= 80) return 'text-ai-blue';
    if (confidence >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const acceptRecommendation = (id: number) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id ? { ...rec, status: 'applied' } : rec
      )
    );
  };

  const dismissRecommendation = (id: number) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id ? { ...rec, status: 'dismissed' } : rec
      )
    );
  };

  const filteredRecommendations = recommendations.filter(rec => {
    if (selectedFilter === 'all') return rec.status !== 'dismissed';
    if (selectedFilter === 'new') return rec.status === 'new';
    if (selectedFilter === 'urgent') return rec.status === 'urgent';
    if (selectedFilter === 'applied') return rec.status === 'applied';
    return rec.type === selectedFilter;
  });

  const newCount = recommendations.filter(r => r.status === 'new').length;
  const urgentCount = recommendations.filter(r => r.status === 'urgent').length;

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
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-ai-blue" />
                <h1 className="text-lg font-semibold">Recommandations IA</h1>
                {(newCount > 0 || urgentCount > 0) && (
                  <div className="flex space-x-1">
                    {newCount > 0 && (
                      <Badge variant="secondary" className="bg-ai-blue text-ai-blue-foreground">
                        {newCount} nouvelles
                      </Badge>
                    )}
                    {urgentCount > 0 && (
                      <Badge variant="destructive" className="animate-pulse-gentle">
                        {urgentCount} urgentes
                      </Badge>
                    )}
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{filteredRecommendations.length} recommandations</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-0 shadow-lg bg-gradient-to-r from-ai-blue/5 to-ai-blue/10">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-ai-blue/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Target className="w-6 h-6 text-ai-blue" />
                  </div>
                  <p className="text-sm text-muted-foreground">Opportunités</p>
                  <p className="text-xl font-bold text-ai-blue">
                    {recommendations.filter(r => r.category === 'opportunity').length}
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Award className="w-6 h-6 text-green-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">Confiance moy.</p>
                  <p className="text-xl font-bold text-green-500">
                    {Math.round(recommendations.reduce((acc, r) => acc + r.confidence, 0) / recommendations.length)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'Actives', count: recommendations.filter(r => r.status !== 'dismissed').length },
            { id: 'new', label: 'Nouvelles', count: newCount },
            { id: 'urgent', label: 'Urgentes', count: urgentCount },
            { id: 'partnership', label: 'Partenariats', count: recommendations.filter(r => r.type === 'partnership').length },
            { id: 'optimization', label: 'Optimisation', count: recommendations.filter(r => r.type === 'optimization').length }
          ].map((filter) => (
            <Button
              key={filter.id}
              variant={selectedFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter(filter.id)}
              className="whitespace-nowrap"
            >
              {filter.label} {filter.count > 0 && `(${filter.count})`}
            </Button>
          ))}
        </div>

        {/* Recommendations List */}
        <div className="space-y-4">
          {filteredRecommendations.map((recommendation, index) => (
            <motion.div
              key={recommendation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className={`border-0 shadow-lg hover:shadow-xl transition-smooth ${
                recommendation.status === 'urgent' ? 'ring-2 ring-destructive/50' : 
                recommendation.status === 'new' ? 'ring-1 ring-ai-blue/30' : ''
              }`}>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getTypeColor(recommendation.type)}`}>
                          {getTypeIcon(recommendation.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold">{recommendation.title}</h3>
                            <Badge className={getStatusColor(recommendation.status)}>
                              {recommendation.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{recommendation.description}</p>
                          
                          {/* Confidence & Impact */}
                          <div className="flex items-center space-x-4 mb-2">
                            <div className="flex items-center space-x-1">
                              <span className="text-xs text-muted-foreground">Confiance:</span>
                              <span className={`text-sm font-medium ${getConfidenceColor(recommendation.confidence)}`}>
                                {recommendation.confidence}%
                              </span>
                            </div>
                            <Badge className={getImpactColor(recommendation.impact)}>
                              Impact {recommendation.impact}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-3 p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Bénéfice estimé</p>
                          <p className="text-sm font-medium">{recommendation.estimatedBenefit}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Coût estimé</p>
                          <p className="text-sm font-medium">{recommendation.estimatedCost}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 col-span-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Délai: {recommendation.timeline}</p>
                        </div>
                      </div>
                    </div>

                    {/* Key Points */}
                    <div>
                      <p className="text-sm font-medium mb-2">Points clés:</p>
                      <div className="space-y-1">
                        {recommendation.keyPoints.slice(0, 3).map((point, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                            <p className="text-sm text-muted-foreground">{point}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Reasoning */}
                    <div className="p-3 bg-ai-blue/5 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Analyse IA:</p>
                      <p className="text-sm">{recommendation.reasoning}</p>
                    </div>

                    {/* Action Required */}
                    <div className="p-3 bg-warning/10 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <Target className="w-4 h-4 text-warning" />
                        <p className="text-sm font-medium text-warning">Action recommandée:</p>
                      </div>
                      <p className="text-sm">{recommendation.actionRequired}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {recommendation.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    {recommendation.status !== 'applied' && recommendation.status !== 'dismissed' && (
                      <div className="flex space-x-2 pt-2">
                        <Button 
                          onClick={() => acceptRecommendation(recommendation.id)}
                          className="flex-1 bg-primary hover:bg-primary/90"
                          size="sm"
                        >
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Appliquer
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => dismissRecommendation(recommendation.id)}
                          className="flex-1"
                          size="sm"
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Ignorer
                        </Button>
                        <Button variant="outline" size="sm">
                          Détails
                        </Button>
                      </div>
                    )}

                    {recommendation.status === 'applied' && (
                      <div className="flex items-center justify-center p-2 bg-green-500/10 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                        <span className="text-sm text-green-500 font-medium">Recommandation appliquée</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredRecommendations.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Aucune recommandation</h3>
            <p className="text-muted-foreground mb-4">
              {selectedFilter === 'all' 
                ? 'L\'IA analyse vos données pour générer de nouvelles recommandations...' 
                : 'Aucune recommandation ne correspond à ce filtre'
              }
            </p>
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Actualiser
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}