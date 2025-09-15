import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { 
  Building, 
  MapPin, 
  Mail, 
  Phone, 
  Globe,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  Target,
  FileText,
  ExternalLink,
  Edit,
  Share2
} from 'lucide-react';

interface PartnershipDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnership: any;
}

export function PartnershipDetailModal({ isOpen, onClose, partnership }: PartnershipDetailModalProps) {
  if (!partnership) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-primary text-primary-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'completed': return 'bg-success text-success-foreground';
      case 'suspended': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      active: 'Actif',
      pending: 'En attente',
      completed: 'Terminé',
      suspended: 'Suspendu'
    };
    return labels[status] || status;
  };

  const getTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      research: 'Recherche',
      education: 'Éducation', 
      innovation: 'Innovation',
      technology: 'Technologie',
      cultural: 'Culturel',
      commercial: 'Commercial'
    };
    return types[type] || type;
  };

  const budgetUtilization = (partnership.spent / partnership.budget) * 100;
  const remainingBudget = partnership.budget - partnership.spent;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Building className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-lg">{partnership.name}</DialogTitle>
              <DialogDescription className="flex items-center space-x-2">
                <MapPin className="w-3 h-3" />
                <span>{partnership.city}, {partnership.country}</span>
              </DialogDescription>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(partnership.status)}>
              {getStatusLabel(partnership.status)}
            </Badge>
            <Badge variant="outline">
              {getTypeLabel(partnership.type)}
            </Badge>
            <div className="ml-auto text-right">
              <span className="text-lg font-bold text-ai-blue">
                {partnership.aiScore}%
              </span>
              <p className="text-xs text-muted-foreground">Score IA</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Description */}
          <div>
            <h4 className="font-medium mb-2 flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Description</span>
            </h4>
            <p className="text-sm text-muted-foreground">{partnership.description}</p>
          </div>

          {/* Progress */}
          <div>
            <h4 className="font-medium mb-3">Progression du partenariat</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Avancement</span>
                <span className="font-medium">{partnership.progress}%</span>
              </div>
              <Progress value={partnership.progress} className="h-2" />
            </div>
          </div>

          {/* Budget Information */}
          <div>
            <h4 className="font-medium mb-3 flex items-center space-x-2">
              <DollarSign className="w-4 h-4" />
              <span>Informations budgétaires</span>
            </h4>
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-primary">
                  {(partnership.budget / 1000).toFixed(0)}K€
                </p>
                <p className="text-xs text-muted-foreground">Budget total</p>
              </div>
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-warning">
                  {(partnership.spent / 1000).toFixed(0)}K€
                </p>
                <p className="text-xs text-muted-foreground">Dépensé</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Utilisation du budget</span>
                <span className="font-medium">{budgetUtilization.toFixed(1)}%</span>
              </div>
              <Progress value={budgetUtilization} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Reste disponible: {remainingBudget.toLocaleString()}€
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h4 className="font-medium mb-3 flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Calendrier</span>
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Date de début</p>
                <p className="font-medium">
                  {new Date(partnership.startDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Date de fin</p>
                <p className="font-medium">
                  {new Date(partnership.endDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-medium mb-3">Informations de contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{partnership.contactEmail}</p>
                  <p className="text-xs text-muted-foreground">Email principal</p>
                </div>
              </div>
              
              {partnership.contactPhone && (
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{partnership.contactPhone}</p>
                    <p className="text-xs text-muted-foreground">Téléphone</p>
                  </div>
                </div>
              )}
              
              {partnership.website && (
                <div className="flex items-center space-x-3">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{partnership.website}</p>
                    <p className="text-xs text-muted-foreground">Site web</p>
                  </div>
                  <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Objectives */}
          {partnership.objectives && partnership.objectives.length > 0 && (
            <div>
              <h4 className="font-medium mb-3 flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Objectifs du partenariat</span>
              </h4>
              <div className="space-y-2">
                {partnership.objectives.map((objective: string, index: number) => (
                  <div key={index} className="flex items-start space-x-2 p-2 bg-muted/30 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm">{objective}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Insights */}
          <div className="p-4 bg-ai-blue/5 rounded-lg border border-ai-blue/20">
            <h4 className="font-medium mb-2 flex items-center space-x-2 text-ai-blue">
              <TrendingUp className="w-4 h-4" />
              <span>Insights IA</span>
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Score de compatibilité</span>
                <span className="font-medium text-ai-blue">{partnership.aiScore}%</span>
              </div>
              {partnership.aiScore >= 90 && (
                <p className="text-xs text-ai-blue">
                  🎯 Partenariat très prometteur avec un potentiel élevé de succès
                </p>
              )}
              {partnership.aiScore >= 80 && partnership.aiScore < 90 && (
                <p className="text-xs text-ai-blue">
                  ✅ Bon partenariat avec de bonnes perspectives d'évolution
                </p>
              )}
              {partnership.aiScore < 80 && (
                <p className="text-xs text-ai-blue">
                  ⚠️ Partenariat nécessitant une attention particulière
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => {
                // Simulate edit action
                console.log('Edit partnership:', partnership.id);
              }}
            >
              <Edit className="w-4 h-4 mr-2" />
              Modifier
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => {
                // Simulate share action
                navigator.share?.({
                  title: `Partenariat ${partnership.name}`,
                  text: partnership.description,
                });
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Partager
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}