import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AddProjectModal } from './AddProjectModal';
import { ProjectDetailModal } from './ProjectDetailModal';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Calendar, 
  Users, 
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Target,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';

interface ProjectTrackingProps {
  onNavigate: (screen: string) => void;
}

const initialProjects = [
  {
    id: 1,
    name: 'Projet Innovation IA',
    description: 'Développement d\'outils IA pour l\'apprentissage personnalisé',
    partnership: 'Université de Montréal',
    partnershipId: 1,
    category: 'research',
    priority: 'high',
    status: 'active',
    progress: 70,
    startDate: '2024-01-15',
    endDate: '2024-12-15',
    deadline: '2024-12-15',
    budget: 35000,
    teamSize: 8,
    objectives: ['Développer des algorithmes d\'IA', 'Former l\'équipe', 'Publier les résultats'],
    milestones: ['Phase de recherche', 'Développement prototype', 'Tests utilisateurs', 'Déploiement'],
    tasks: [
      { id: 1, name: 'Recherche bibliographique', completed: true, deadline: '2024-02-15' },
      { id: 2, name: 'Conception architecture', completed: true, deadline: '2024-03-01' },
      { id: 3, name: 'Développement MVP', completed: false, deadline: '2024-06-15' },
      { id: 4, name: 'Tests et validation', completed: false, deadline: '2024-09-30' }
    ],
    team: [
      { name: 'Dr. Sophie Martin', role: 'Chef de projet' },
      { name: 'Jean Dupont', role: 'Développeur IA' },
      { name: 'Marie Dubois', role: 'Designer UX' }
    ]
  },
  {
    id: 2,
    name: 'Recherche Blockchain',
    description: 'Exploration des applications blockchain dans l\'éducation',
    partnership: 'École Polytechnique',
    partnershipId: 2,
    category: 'innovation',
    priority: 'medium',
    status: 'active',
    progress: 45,
    startDate: '2024-03-01',
    endDate: '2025-02-28',
    deadline: '2024-11-30',
    budget: 25000,
    teamSize: 5,
    objectives: ['Recherche blockchain éducation', 'Prototype de certification', 'Publication académique'],
    milestones: ['Étude de faisabilité', 'Développement prototype', 'Tests pilotes'],
    tasks: [
      { id: 1, name: 'Analyse des besoins', completed: true, deadline: '2024-04-15' },
      { id: 2, name: 'Conception technique', completed: false, deadline: '2024-07-01' },
      { id: 3, name: 'Développement', completed: false, deadline: '2024-10-15' }
    ],
    team: [
      { name: 'Prof. Michel Bernard', role: 'Responsable scientifique' },
      { name: 'Alice Chen', role: 'Développeuse blockchain' }
    ]
  },
  {
    id: 3,
    name: 'Formation Entrepreneuriat',
    description: 'Programme de formation en entrepreneuriat numérique',
    partnership: 'HEC Montréal',
    partnershipId: 3,
    category: 'training',
    priority: 'low',
    status: 'completed',
    progress: 100,
    startDate: '2023-09-01',
    endDate: '2024-06-30',
    deadline: '2024-06-30',
    budget: 18000,
    teamSize: 6,
    objectives: ['Former 50 étudiants', 'Créer du contenu pédagogique', 'Évaluer l\'impact'],
    milestones: ['Conception programme', 'Formation pilote', 'Déploiement complet', 'Évaluation'],
    tasks: [
      { id: 1, name: 'Conception curriculum', completed: true, deadline: '2023-10-15' },
      { id: 2, name: 'Formation des formateurs', completed: true, deadline: '2023-11-30' },
      { id: 3, name: 'Sessions de formation', completed: true, deadline: '2024-05-31' },
      { id: 4, name: 'Évaluation finale', completed: true, deadline: '2024-06-30' }
    ],
    team: [
      { name: 'Mme. Claire Rousseau', role: 'Coordinatrice pédagogique' },
      { name: 'Paul Martin', role: 'Formateur senior' }
    ]
  }
];

const mockPartnerships = [
  { id: 1, name: 'Université de Montréal' },
  { id: 2, name: 'École Polytechnique' },
  { id: 3, name: 'HEC Montréal' },
  { id: 4, name: 'Concordia University' }
];

export function ProjectTracking({ onNavigate }: ProjectTrackingProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-primary text-primary-foreground';
      case 'completed': return 'bg-success text-success-foreground';
      case 'paused': return 'bg-warning text-warning-foreground';
      case 'cancelled': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      active: 'Actif',
      completed: 'Terminé',
      paused: 'En pause',
      cancelled: 'Annulé',
      planning: 'Planification'
    };
    return labels[status] || status;
  };

  const getPriorityLabel = (priority: string) => {
    const labels: Record<string, string> = {
      high: 'Élevée',
      medium: 'Moyenne',
      low: 'Faible'
    };
    return labels[priority] || priority;
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      research: 'Recherche',
      development: 'Développement',
      training: 'Formation',
      innovation: 'Innovation',
      collaboration: 'Collaboration'
    };
    return labels[category] || category;
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.partnership.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || project.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleAddProject = (newProject: any) => {
    setProjects(prev => [...prev, newProject]);
    toast.success('Projet créé avec succès', {
      description: `${newProject.name} a été ajouté à vos projets`,
    });
  };

  const handleDeleteProject = (id: number) => {
    const project = projects.find(p => p.id === id);
    setProjects(prev => prev.filter(p => p.id !== id));
    toast.success('Projet supprimé', {
      description: `${project?.name} a été supprimé`,
    });
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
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
              <h1 className="text-lg font-semibold">Suivi des Projets</h1>
              <p className="text-sm text-muted-foreground">{filteredProjects.length} projets</p>
            </div>
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="w-4 h-4 mr-1" />
            Nouveau
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-0 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Projets Actifs</p>
                    <p className="text-2xl font-bold text-primary">
                      {projects.filter(p => p.status === 'active').length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Taux de Completion</p>
                    <p className="text-2xl font-bold text-ai-blue">
                      {Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length)}%
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-ai-blue/10 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-ai-blue" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-lg bg-gradient-to-r from-warning/5 to-warning/10">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-warning" />
                <CardTitle className="text-lg">Échéances Importantes</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {projects.filter(p => p.status === 'active').slice(0, 3).map((project, index) => {
                const daysLeft = getDaysRemaining(project.deadline);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-background/50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(project.deadline).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${daysLeft < 7 ? 'text-destructive' : daysLeft < 30 ? 'text-warning' : 'text-muted-foreground'}`}>
                        {daysLeft > 0 ? `${daysLeft} jours` : 'Échue'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {daysLeft > 0 ? 'restants' : ''}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </motion.div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom, partenariat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['all', 'active', 'completed', 'paused', 'cancelled'].map((status) => (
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

        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['all', 'high', 'medium', 'low'].map((priority) => (
            <Button
              key={priority}
              variant={priorityFilter === priority ? "default" : "outline"}
              size="sm"
              onClick={() => setPriorityFilter(priority)}
              className="whitespace-nowrap"
            >
              {priority === 'all' ? 'Tous' : getPriorityLabel(priority)}
            </Button>
          ))}
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-smooth">
                <CardContent className="p-4">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h3 className="font-semibold">{project.name}</h3>
                          <Badge className={getStatusColor(project.status)}>
                            {getStatusLabel(project.status)}
                          </Badge>
                          <Badge variant="outline" className={getPriorityColor(project.priority)}>
                            {getPriorityLabel(project.priority)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{project.partnership}</p>
                        <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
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
                          onClick={() => handleDeleteProject(project.id)}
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
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Budget</p>
                            <p className="text-sm font-medium">{project.budget.toLocaleString()}€</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Équipe</p>
                            <p className="text-sm font-medium">{project.team.length} membres</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Tâches</p>
                            <p className="text-sm font-medium">
                              {project.tasks.filter(t => t.completed).length}/{project.tasks.length}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Échéance</p>
                            <p className="text-sm font-medium">
                              {new Date(project.deadline).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Team Members */}
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Équipe</p>
                      <div className="flex flex-wrap gap-1">
                        {project.team.map((member, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {member.name}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2 pt-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          toast.info('Détails du projet', {
                            description: `Voir les détails de ${project.name}`,
                          });
                          setSelectedProjectId(project.id);
                          setIsDetailModalOpen(true);
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Voir détails
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          toast.info('Équipe du projet', {
                            description: `Gérer l'équipe de ${project.name}`,
                          });
                        }}
                      >
                        <Users className="w-3 h-3 mr-1" />
                        Équipe
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-primary hover:bg-primary/90"
                        onClick={() => {
                          toast.info('Édition du projet', {
                            description: `Modifier ${project.name}`,
                          });
                        }}
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Modifier
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Aucun projet trouvé</h3>
            <p className="text-muted-foreground mb-4">
              Modifiez vos filtres ou créez un nouveau projet
            </p>
            <Button 
              className="bg-primary hover:bg-primary/90"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Créer un projet
            </Button>
          </motion.div>
        )}
      </div>

      {/* Add Project Modal */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProject}
        partnerships={mockPartnerships}
      />

      {/* Project Detail Modal */}
      <ProjectDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        project={projects.find(p => p.id === selectedProjectId)}
      />
    </div>
  );
}