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
  Building, 
  MapPin, 
  Mail, 
  Phone, 
  Globe,
  Calendar,
  DollarSign,
  FileText,
  X,
  CheckCircle2
} from 'lucide-react';

interface AddPartnershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (partnership: any) => void;
}

const partnershipTypes = [
  { value: 'research', label: 'Recherche' },
  { value: 'education', label: 'Éducation' },
  { value: 'innovation', label: 'Innovation' },
  { value: 'technology', label: 'Technologie' },
  { value: 'cultural', label: 'Culturel' },
  { value: 'commercial', label: 'Commercial' }
];

const countries = [
  { value: 'benin', label: 'Bénin' },
  { value: 'france', label: 'France' },
  { value: 'canada', label: 'Canada' },
  { value: 'usa', label: 'États-Unis' },
  { value: 'germany', label: 'Allemagne' },
  { value: 'uk', label: 'Royaume-Uni' }
];

export function AddPartnershipModal({ isOpen, onClose, onAdd }: AddPartnershipModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    country: '',
    city: '',
    contactEmail: '',
    contactPhone: '',
    website: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: '',
    objectives: [] as string[],
    status: 'pending'
  });

  const [newObjective, setNewObjective] = useState('');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newPartnership = {
      id: Date.now(),
      ...formData,
      budget: parseFloat(formData.budget) || 0,
      progress: 0,
      aiScore: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
      createdAt: new Date().toISOString(),
      spent: 0
    };

    onAdd(newPartnership);
    
    // Reset form
    setFormData({
      name: '',
      type: '',
      country: '',
      city: '',
      contactEmail: '',
      contactPhone: '',
      website: '',
      description: '',
      startDate: '',
      endDate: '',
      budget: '',
      objectives: [],
      status: 'pending'
    });
    
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
            <span>Nouveau Partenariat</span>
          </DialogTitle>
          <DialogDescription>
            Créez un nouveau partenariat académique
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Informations de base */}
          <div className="space-y-3">
            <div>
              <Label htmlFor="name">Nom de l'institution *</Label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Université de Montréal"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="type">Type</Label>
                <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {partnershipTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="country">Pays</Label>
                <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="city">Ville</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="Ex: Montréal"
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Informations de contact</h4>
            
            <div>
              <Label htmlFor="contactEmail">Email de contact</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                  placeholder="contact@institution.edu"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="contactPhone">Téléphone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="contactPhone"
                    value={formData.contactPhone}
                    onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                    placeholder="+33 1 23 45 67 89"
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="website">Site web</Label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="website"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    placeholder="www.site.edu"
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Projet */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Détails du projet</h4>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Décrivez les objectifs et le contexte du partenariat..."
                rows={3}
              />
            </div>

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

            <div>
              <Label htmlFor="budget">Budget (€)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  placeholder="50000"
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {/* Objectifs */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Objectifs du partenariat</h4>
            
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
              <div className="flex flex-wrap gap-2">
                {formData.objectives.map((objective, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="flex items-center space-x-1 pr-1"
                  >
                    <span className="text-xs">{objective}</span>
                    <button
                      type="button"
                      onClick={() => removeObjective(index)}
                      className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <DialogFooter className="flex space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting || !formData.name} className="bg-primary hover:bg-primary/90">
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Création...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Créer le partenariat</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}