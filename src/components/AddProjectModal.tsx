import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { 
  Plus, 
  Calendar, 
  Target, 
  Users,
  Clock,
  CheckCircle2,
  X,
  AlertTriangle
} from 'lucide-react';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (project: any) => void;
  partnerships: Array<{ id: number; name: string }>;
}

const projectPriorities = [
  { value: 'low', label: 'Faible', color: 'bg-success' },
  { value: 'medium', label: 'Moyenne', color: 'bg-warning' },
  { value: 'high', label: 'Élevée', color: 'bg-destructive' },
  { value: 'critical', label: 'Critique', color: 'bg-destructive' }
];

const projectCategories = [
  { value: 'research', label: 'Recherche' },
  { value: 'development', label: 'Développement' },
  { value: 'training', label: 'Formation' },
  { value: 'innovation', label: 'Innovation' },
  { value: 'collaboration', label: 'Collaboration' }
];

export function AddProjectModal({ isOpen, onClose, onAdd, partnerships }: AddProjectModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    partnership: '',
    category: '',
    priority: 'medium',
    startDate: '',
    endDate: '',
    budget: '',
    teamSize: '',
    objectives: [] as string[],
    milestones: [] as string[],
    status: 'planning'
  });

  const [newObjective, setNewObjective] = useState('');
  const [newMilestone, setNewMilestone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addObjective = () => {
    if (newObjective.trim() && formData.objectives.length < 5) {
      setFormData(prev => ({
        ...prev,
        objectives: [...prev.objectives, newObjective.trim()]
      }));
      setNewObjective('');
    }
  };

  const removeObjective = (index: number) => {
    setFormData(prev => ({
      ...prev,
      objectives: prev.objectives.filter((_, i) => i !== index)
    }));
  };

  const addMilestone = () => {
    if (newMilestone.trim() && formData.milestones.length < 5) {
      setFormData(prev => ({
        ...prev,
        milestones: [...prev.milestones, newMilestone.trim()]
      }));
      setNewMilestone('');
    }
  };

  const removeMilestone = (index: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index)
    }));
  };

  const calculateProjectDuration = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const selectedPartnership = partnerships.find(p => p.id === parseInt(formData.partnership));
    const duration = calculateProjectDuration();

    const newProject = {
      id: Date.now(),
      ...formData,
      partnership: selectedPartnership?.name || '',
      partnershipId: parseInt(formData.partnership),
      budget: parseFloat(formData.budget) || 0,
      teamSize: parseInt(formData.teamSize) || 1,
      progress: 0,
      duration: duration,
      createdAt: new Date().toISOString(),
      tasks: [],
      team: []
    };

    onAdd(newProject);
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      partnership: '',
      category: '',
      priority: 'medium',
      startDate: '',
      endDate: '',
      budget: '',
      teamSize: '',
      objectives: [],
      milestones: [],
      status: 'planning'
    });
    
    setIsSubmitting(false);
    onClose();
  };

  const duration = calculateProjectDuration();
  const selectedPriority = projectPriorities.find(p => p.value === formData.priority);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-warning rounded-lg flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
            <span>Nouveau Projet</span>
          </DialogTitle>
          <DialogDescription>
            Créez un nouveau projet collaboratif
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Informations de base */}
          <div className="space-y-3">
            <div>
              <Label htmlFor="name">Nom du projet *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Ex: Projet Innovation IA"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Décrivez les objectifs et le contexte du projet..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="partnership">Partenariat</Label>
                <Select value={formData.partnership} onValueChange={(value) => handleInputChange('partnership', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {partnerships.map((partnership) => (
                      <SelectItem key={partnership.id} value={partnership.id.toString()}>
                        {partnership.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="category">Catégorie</Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectCategories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="priority">Priorité</Label>
              <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {projectPriorities.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${priority.color}`}></div>
                        <span>{priority.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Planning */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Planning du projet</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="startDate">Date de début</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="endDate">Date de fin</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                />
              </div>
            </div>

            {duration && (
              <div className="p-3 bg-ai-blue/10 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-ai-blue" />
                  <span className="text-sm text-ai-blue">
                    Durée estimée: {duration} jours ({Math.ceil(duration / 30)} mois)
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="budget">Budget (€)</Label>
                <Input
                  id="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  placeholder="25000"
                />
              </div>

              <div>
                <Label htmlFor="teamSize">Taille de l'équipe</Label>
                <Input
                  id="teamSize"
                  type="number"
                  value={formData.teamSize}
                  onChange={(e) => handleInputChange('teamSize', e.target.value)}
                  placeholder="5"
                  min="1"
                />
              </div>
            </div>
          </div>

          {/* Objectifs */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Objectifs du projet</h4>
            
            <div className="flex space-x-2">
              <Input
                value={newObjective}
                onChange={(e) => setNewObjective(e.target.value)}
                placeholder="Ajouter un objectif..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addObjective())}
              />
              <Button type="button" onClick={addObjective} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {formData.objectives.length > 0 && (
              <div className="space-y-2">
                {formData.objectives.map((objective, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Target className="w-3 h-3 text-primary" />
                      <span className="text-sm">{objective}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeObjective(index)}
                      className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Jalons */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Jalons principaux</h4>
            
            <div className="flex space-x-2">
              <Input
                value={newMilestone}
                onChange={(e) => setNewMilestone(e.target.value)}
                placeholder="Ajouter un jalon..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMilestone())}
              />
              <Button type="button" onClick={addMilestone} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {formData.milestones.length > 0 && (
              <div className="space-y-2">
                {formData.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-3 h-3 text-warning" />
                      <span className="text-sm">{milestone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMilestone(index)}
                      className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Validation Warnings */}
          {formData.startDate && formData.endDate && new Date(formData.startDate) >= new Date(formData.endDate) && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-destructive" />
                <span className="text-sm text-destructive">La date de fin doit être postérieure à la date de début</span>
              </div>
            </div>
          )}

          <DialogFooter className="flex space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Annuler
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting || !formData.name || (formData.startDate && formData.endDate && new Date(formData.startDate) >= new Date(formData.endDate))} 
              className="bg-warning hover:bg-warning/90"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Création...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Créer le projet</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}