import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { AddPartnershipModal } from './AddPartnershipModal';
import { PartnershipDetailModal } from './PartnershipDetailModal';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Filter,
  Users,
  Globe,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  TrendingUp,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Building
} from 'lucide-react';

interface PartnershipManagementProps {
  onNavigate: (screen: string) => void;
}

const initialPartnerships = [
  {
    id: 1,
    name: 'Université de Montréal',
    type: 'research',
    country: 'Canada',
    city: 'Montréal',
    status: 'active',
    progress: 85,
    budget: 50000,
    spent: 42500,
    aiScore: 92,
    contactEmail: 'contact@umontreal.ca',
    contactPhone: '+1 514 343 6111',
    website: 'www.umontreal.ca',
    startDate: '2024-01-15',
    endDate: '2024-12-15',
    description: 'Partenariat de recherche en intelligence artificielle appliquée à l\'éducation',
    objectives: ['Développer des outils IA pour l\'apprentissage', 'Former les étudiants aux nouvelles technologies', 'Publier des articles de recherche']
  },
  {
    id: 2,
    name: 'École Polytechnique',
    type: 'technology',
    country: 'France',
    city: 'Paris',
    status: 'pending',
    progress: 30,
    budget: 75000,
    spent: 22500,
    aiScore: 78,
    contactEmail: 'international@polytechnique.edu',
    contactPhone: '+33 1 69 33 33 33',
    website: 'www.polytechnique.edu',
    startDate: '2024-03-01',
    endDate: '2025-02-28',
    description: 'Collaboration technologique pour le développement blockchain',
    objectives: ['Recherche blockchain', 'Formation des étudiants', 'Innovation technologique']
  },
  {
    id: 3,
    name: 'HEC Montréal',
    type: 'education',
    country: 'Canada',
    city: 'Montréal',
    status: 'completed',
    progress: 100,
    budget: 60000,
    spent: 58000,
    aiScore: 95,
    contactEmail: 'partenariats@hec.ca',
    contactPhone: '+1 514 340 6000',
    website: 'www.hec.ca',
    startDate: '2023-09-01',
    endDate: '2024-06-30',
    description: 'Programme de formation en entrepreneuriat et gestion',
    objectives: ['Formation entrepreneuriat', 'Échange d\'étudiants', 'Développement de programmes']
  }
];

export function PartnershipManagement({ onNavigate }: PartnershipManagementProps) {
  const [partnerships, setPartnerships] = useState(initialPartnerships);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPartnership, setSelectedPartnership] = useState<any>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-primary text-primary-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'completed': return 'bg-success text-success-foreground';
      case 'suspended': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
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

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      active: 'Actif',
      pending: 'En attente',
      completed: 'Terminé',
      suspended: 'Suspendu'
    };
    return labels[status] || status;
  };

  const filteredPartnerships = partnerships.filter(partnership => {
    const matchesSearch = partnership.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partnership.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partnership.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || partnership.status === statusFilter;
    const matchesType = typeFilter === 'all' || partnership.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleAddPartnership = (newPartnership: any) => {
    setPartnerships(prev => [...prev, newPartnership]);
    toast.success('Partenariat créé avec succès', {
      description: `${newPartnership.name} a été ajouté à vos partenariats`,
    });
  };

  const handleDeletePartnership = (id: number) => {
    const partnership = partnerships.find(p => p.id === id);
    setPartnerships(prev => prev.filter(p => p.id !== id));
    toast.success('Partenariat supprimé', {
      description: `${partnership?.name} a été retiré de vos partenariats`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b px-4 py-3">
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
              <h1 className="text-lg font-semibold">Gestion des Partenariats</h1>
              <p className="text-sm text-muted-foreground">{filteredPartnerships.length} partenariats</p>
            </div>
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 mr-1" />
            Nouveau
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par nom, ville, pays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {/* Status Filters */}
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {['all', 'active', 'pending', 'completed', 'suspended'].map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(status)}
                className="whitespace-nowrap"
              >
                {status === 'all' ? 'Tous' : getStatusLabel(status)}
              </Button>
            ))}
          </div>
          
          {/* Type Filters */}
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {['all', 'research', 'education', 'innovation', 'technology', 'cultural', 'commercial'].map((type) => (
              <Button
                key={type}
                variant={typeFilter === type ? "default" : "outline"}
                size="sm"
                onClick={() => setTypeFilter(type)}
                className="whitespace-nowrap"
              >
                {type === 'all' ? 'Tous' : getTypeLabel(type)}
              </Button>
            ))}
          </div>
        </div>

        {/* Partnership List */}
        <div className="space-y-4">
          {filteredPartnerships.map((partnership, index) => (
            <motion.div
              key={partnership.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="cursor-pointer"
              onClick={() => setSelectedPartnership(partnership)}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all">
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-lg">{partnership.name}</h3>
                          <Badge className={getStatusColor(partnership.status)}>
                            {getStatusLabel(partnership.status)}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Building className="w-3 h-3" />
                            <span>{getTypeLabel(partnership.type)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{partnership.city}, {partnership.country}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Edit action
                            toast.info('Fonctionnalité d\'édition', {
                              description: 'L\'édition sera disponible dans une prochaine version',
                            });
                          }}
                          className="w-8 h-8 p-0"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePartnership(partnership.id);
                          }}
                          className="w-8 h-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progression</span>
                        <span>{partnership.progress}%</span>
                      </div>
                      <Progress value={partnership.progress} className="h-2" />
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border/50">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground mb-1">
                          <DollarSign className="w-3 h-3" />
                          <span>Budget</span>
                        </div>
                        <p className="font-semibold">{(partnership.budget / 1000).toFixed(0)}K€</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground mb-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>Dépensé</span>
                        </div>
                        <p className="font-semibold">{(partnership.spent / 1000).toFixed(0)}K€</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground mb-1">
                          <Users className="w-3 h-3" />
                          <span>Score IA</span>
                        </div>
                        <p className="font-semibold text-ai-blue">{partnership.aiScore}%</p>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Mail className="w-3 h-3" />
                          <span>{partnership.contactEmail}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Globe className="w-3 h-3" />
                          <span>{partnership.website}</span>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPartnership(partnership);
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Détails
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPartnerships.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Aucun partenariat trouvé</h3>
            <p className="text-muted-foreground mb-4">
              Essayez de modifier vos critères de recherche
            </p>
            <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Créer un partenariat
            </Button>
          </motion.div>
        )}
      </div>

      {/* Add Partnership Modal */}
      <AddPartnershipModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddPartnership}
      />

      {/* Partnership Detail Modal */}
      <PartnershipDetailModal
        isOpen={selectedPartnership !== null}
        onClose={() => setSelectedPartnership(null)}
        partnership={selectedPartnership}
      />
    </div>
  );
}