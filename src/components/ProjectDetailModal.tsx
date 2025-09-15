import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Users, 
  Target,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Edit,
  Share2,
  Plus,
  X
} from 'lucide-react';

interface ProjectDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: any;
}

export function ProjectDetailModal({ isOpen, onClose, project }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!project) return null;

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

  const completedTasks = project.tasks?.filter((t: any) => t.completed).length || 0;
  const totalTasks = project.tasks?.length || 0;
  const taskProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysRemaining = getDaysRemaining(project.deadline);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-warning" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-lg">{project.name}</DialogTitle>
              <DialogDescription>
                {project.partnership}
              </DialogDescription>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(project.status)}>
              {getStatusLabel(project.status)}
            </Badge>
            <Badge className={getPriorityColor(project.priority)}>
              {getPriorityLabel(project.priority)}
            </Badge>
            <div className="ml-auto text-right">
              <span className="text-lg font-bold text-primary">
                {project.progress}%
              </span>
              <p className="text-xs text-muted-foreground">Progression</p>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="tasks">Tâches</TabsTrigger>
            <TabsTrigger value="team">Équipe</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-4">
            {/* Description */}
            <div>
              <h4 className="font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </div>

            {/* Progress Overview */}
            <div>
              <h4 className="font-medium mb-3">Progression globale</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Avancement du projet</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-3" />
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Budget</span>
                </div>
                <p className="text-xl font-bold text-primary">
                  {(project.budget / 1000).toFixed(0)}K€
                </p>
              </div>
              
              <div className="text-center p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Équipe</span>
                </div>
                <p className="text-xl font-bold text-warning">
                  {project.team?.length || 0}
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h4 className="font-medium mb-3 flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Calendrier</span>
              </h4>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-xs text-muted-foreground">Début</p>
                  <p className="font-medium">
                    {new Date(project.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Échéance</p>
                  <p className="font-medium">
                    {new Date(project.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              {daysRemaining > 0 && (
                <div className={`p-3 rounded-lg ${
                  daysRemaining < 7 ? 'bg-destructive/10 border border-destructive/20' :
                  daysRemaining < 30 ? 'bg-warning/10 border border-warning/20' :
                  'bg-success/10 border border-success/20'
                }`}>
                  <div className="flex items-center space-x-2">
                    <Clock className={`w-4 h-4 ${
                      daysRemaining < 7 ? 'text-destructive' :
                      daysRemaining < 30 ? 'text-warning' :
                      'text-success'
                    }`} />
                    <span className={`text-sm font-medium ${
                      daysRemaining < 7 ? 'text-destructive' :
                      daysRemaining < 30 ? 'text-warning' :
                      'text-success'
                    }`}>
                      {daysRemaining} jours restants
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Objectives */}
            {project.objectives && project.objectives.length > 0 && (
              <div>
                <h4 className="font-medium mb-3">Objectifs</h4>
                <div className="space-y-2">
                  {project.objectives.map((objective: string, index: number) => (
                    <div key={index} className="flex items-start space-x-2 p-2 bg-muted/30 rounded-lg">
                      <Target className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
                      <span className="text-sm">{objective}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="tasks" className="space-y-4 mt-4">
            {/* Tasks Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Progression des tâches</h4>
                <span className="text-sm text-muted-foreground">
                  {completedTasks}/{totalTasks} terminées
                </span>
              </div>
              <Progress value={taskProgress} className="h-2" />
            </div>

            {/* Tasks List */}
            <div className="space-y-3">
              {project.tasks && project.tasks.length > 0 ? (
                project.tasks.map((task: any, index: number) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-start space-x-3 p-3 rounded-lg border ${
                      task.completed ? 'bg-success/5 border-success/20' : 'bg-muted/30 border-border'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      task.completed ? 'bg-success text-white' : 'bg-muted border-2 border-muted-foreground'
                    }`}>
                      {task.completed && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {task.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Échéance: {new Date(task.deadline).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Aucune tâche définie</p>
                </div>
              )}
            </div>

            {/* Milestones */}
            {project.milestones && project.milestones.length > 0 && (
              <div className="mt-6">
                <h4 className="font-medium mb-3">Jalons principaux</h4>
                <div className="space-y-2">
                  {project.milestones.map((milestone: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2 p-2 bg-ai-blue/5 rounded-lg">
                      <div className="w-2 h-2 bg-ai-blue rounded-full"></div>
                      <span className="text-sm">{milestone}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="team" className="space-y-4 mt-4">
            {/* Team Overview */}
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-semibold">{project.team?.length || 0} membres</p>
              <p className="text-sm text-muted-foreground">dans cette équipe</p>
            </div>

            {/* Team Members */}
            <div className="space-y-3">
              {project.team && project.team.length > 0 ? (
                project.team.map((member: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Aucun membre d'équipe défini</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-4 border-t">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => {
              console.log('Edit project:', project.id);
            }}
          >
            <Edit className="w-4 h-4 mr-2" />
            Modifier
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => {
              navigator.share?.({
                title: `Projet ${project.name}`,
                text: project.description,
              });
            }}
          >
            <Share2 className="w-4 h-4 mr-2" />
            Partager
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}