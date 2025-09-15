import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  Eye,
  EyeOff,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Smartphone,
  Lock,
  Key,
  Mail,
  Settings,
  HelpCircle,
  LogOut
} from 'lucide-react';

interface SettingsScreenProps {
  onNavigate: (screen: string) => void;
  userType: 'admin' | 'professor' | 'student';
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function SettingsScreen({ onNavigate, userType, isDarkMode, onToggleDarkMode }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    aiRecommendations: true,
    budgetAlerts: true,
    projectUpdates: true,
    partnershipNews: false,
    weeklyReport: true
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    dataSharing: false,
    analytics: true,
    locationServices: false
  });

  const [accessibility, setAccessibility] = useState({
    fontSize: 'medium',
    highContrast: false,
    screenReader: false,
    voiceNavigation: false,
    reducedMotion: false
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    biometric: true,
    autoLock: '5min',
    sessionTimeout: '30min'
  });

  const getUserTypeText = (type: 'admin' | 'professor' | 'student') => {
    switch (type) {
      case 'admin': return 'Administrateur';
      case 'professor': return 'Professeur';
      case 'student': return 'Étudiant';
      default: return type;
    }
  };

  const exportData = () => {
    console.log('Exporting user data...');
  };

  const importData = () => {
    console.log('Importing user data...');
  };

  const handleLogout = () => {
    localStorage.removeItem('uac-partnerhub-logged-in');
    localStorage.removeItem('uac-partnerhub-usertype');
    onNavigate('login');
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem('uac-partnerhub-onboarded');
    localStorage.removeItem('uac-partnerhub-logged-in');
    localStorage.removeItem('uac-partnerhub-usertype');
    onNavigate('onboarding');
  };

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
              <h1 className="text-lg font-semibold">Paramètres</h1>
              <p className="text-sm text-muted-foreground">Personnalisez votre expérience</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
            <HelpCircle className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="profile" className="text-xs">Profil</TabsTrigger>
            <TabsTrigger value="notifications" className="text-xs">Notifications</TabsTrigger>
            <TabsTrigger value="privacy" className="text-xs">Confidentialité</TabsTrigger>
            <TabsTrigger value="system" className="text-xs">Système</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4">
            {/* User Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Profil Utilisateur</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <Badge className="mb-2">
                        {getUserTypeText(userType)}
                      </Badge>
                      <h3 className="font-semibold">Utilisateur UAC</h3>
                      <p className="text-sm text-muted-foreground">user@uac-partnerhub.com</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="displayName">Nom d'affichage</Label>
                      <Input id="displayName" defaultValue="Utilisateur UAC" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue="user@uac-partnerhub.com" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input id="phone" type="tel" placeholder="+33 1 23 45 67 89" />
                    </div>
                    <div>
                      <Label htmlFor="organization">Organisation</Label>
                      <Input id="organization" defaultValue="Université d'Abomey-Calavi" />
                    </div>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Sauvegarder les modifications
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Account Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Actions du Compte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start" onClick={exportData}>
                    <Download className="w-4 h-4 mr-2" />
                    Exporter mes données
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={importData}>
                    <Upload className="w-4 h-4 mr-2" />
                    Importer des données
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Se déconnecter
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            {/* Notification Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Bell className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Préférences de Notification</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Push Notifications */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Canaux de notification</h4>
                    {[
                      { key: 'push', label: 'Notifications push', icon: Smartphone },
                      { key: 'email', label: 'Email', icon: Mail },
                      { key: 'sms', label: 'SMS', icon: Volume2 }
                    ].map(({ key, label, icon: Icon }) => (
                      <div key={key} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Icon className="w-4 h-4 text-muted-foreground" />
                          <span>{label}</span>
                        </div>
                        <Switch
                          checked={notifications[key as keyof typeof notifications]}
                          onCheckedChange={(checked) => 
                            setNotifications(prev => ({ ...prev, [key]: checked }))
                          }
                        />
                      </div>
                    ))}
                  </div>

                  {/* Content Types */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Types de contenu</h4>
                    {[
                      { key: 'aiRecommendations', label: 'Recommandations IA' },
                      { key: 'budgetAlerts', label: 'Alertes budgétaires' },
                      { key: 'projectUpdates', label: 'Mises à jour projets' },
                      { key: 'partnershipNews', label: 'Nouvelles partenariats' },
                      { key: 'weeklyReport', label: 'Rapport hebdomadaire' }
                    ].map(({ key, label }) => (
                      <div key={key} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span>{label}</span>
                        <Switch
                          checked={notifications[key as keyof typeof notifications]}
                          onCheckedChange={(checked) => 
                            setNotifications(prev => ({ ...prev, [key]: checked }))
                          }
                        />
                      </div>
                    ))}
                  </div>

                  {/* Quiet Hours */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Heures de silence</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Début</Label>
                        <Select defaultValue="22:00">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="20:00">20:00</SelectItem>
                            <SelectItem value="21:00">21:00</SelectItem>
                            <SelectItem value="22:00">22:00</SelectItem>
                            <SelectItem value="23:00">23:00</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Fin</Label>
                        <Select defaultValue="08:00">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="06:00">06:00</SelectItem>
                            <SelectItem value="07:00">07:00</SelectItem>
                            <SelectItem value="08:00">08:00</SelectItem>
                            <SelectItem value="09:00">09:00</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-4">
            {/* Privacy Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Confidentialité</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: 'profileVisible', label: 'Profil visible', description: 'Votre profil peut être vu par les autres utilisateurs' },
                    { key: 'dataSharing', label: 'Partage de données', description: 'Partager des données anonymisées pour améliorer le service' },
                    { key: 'analytics', label: 'Analyses d\'usage', description: 'Permettre l\'analyse de votre utilisation de l\'application' },
                    { key: 'locationServices', label: 'Services de localisation', description: 'Utiliser votre position pour des recommandations' }
                  ].map(({ key, label, description }) => (
                    <div key={key} className="flex items-start justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{label}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{description}</p>
                      </div>
                      <Switch
                        checked={privacy[key as keyof typeof privacy]}
                        onCheckedChange={(checked) => 
                          setPrivacy(prev => ({ ...prev, [key]: checked }))
                        }
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Security Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Lock className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Sécurité</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Key className="w-4 h-4 text-muted-foreground" />
                      <span>Authentification à deux facteurs</span>
                    </div>
                    <Switch
                      checked={security.twoFactor}
                      onCheckedChange={(checked) => 
                        setSecurity(prev => ({ ...prev, twoFactor: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>Authentification biométrique</span>
                    </div>
                    <Switch
                      checked={security.biometric}
                      onCheckedChange={(checked) => 
                        setSecurity(prev => ({ ...prev, biometric: checked }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Verrouillage automatique</Label>
                    <Select 
                      value={security.autoLock}
                      onValueChange={(value) => setSecurity(prev => ({ ...prev, autoLock: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1min">1 minute</SelectItem>
                        <SelectItem value="5min">5 minutes</SelectItem>
                        <SelectItem value="15min">15 minutes</SelectItem>
                        <SelectItem value="30min">30 minutes</SelectItem>
                        <SelectItem value="never">Jamais</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button variant="outline" className="w-full">
                    <Key className="w-4 h-4 mr-2" />
                    Changer le mot de passe
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="system" className="space-y-4">
            {/* Appearance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Palette className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Apparence</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                      <div>
                        <span className="font-medium">Mode sombre</span>
                        <p className="text-xs text-muted-foreground">
                          {isDarkMode ? 'Interface sombre activée' : 'Interface claire activée'}
                        </p>
                      </div>
                    </div>
                    <Switch checked={isDarkMode} onCheckedChange={onToggleDarkMode} />
                  </div>

                  <div className="space-y-2">
                    <Label>Taille de police</Label>
                    <Select 
                      value={accessibility.fontSize}
                      onValueChange={(value) => setAccessibility(prev => ({ ...prev, fontSize: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Petite</SelectItem>
                        <SelectItem value="medium">Moyenne</SelectItem>
                        <SelectItem value="large">Grande</SelectItem>
                        <SelectItem value="xlarge">Très grande</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span>Contraste élevé</span>
                    <Switch
                      checked={accessibility.highContrast}
                      onCheckedChange={(checked) => 
                        setAccessibility(prev => ({ ...prev, highContrast: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span>Réduire les animations</span>
                    <Switch
                      checked={accessibility.reducedMotion}
                      onCheckedChange={(checked) => 
                        setAccessibility(prev => ({ ...prev, reducedMotion: checked }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* System */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Système</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <Label>Langue</Label>
                    <Select defaultValue="fr">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Fuseau horaire</Label>
                    <Select defaultValue="europe/paris">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="europe/paris">Europe/Paris</SelectItem>
                        <SelectItem value="africa/cotonou">Africa/Cotonou</SelectItem>
                        <SelectItem value="america/new_york">America/New_York</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button variant="outline" className="w-full">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Vérifier les mises à jour
                  </Button>

                  <Button 
                    variant="outline" 
                    className="w-full text-destructive hover:text-destructive"
                    onClick={handleResetOnboarding}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Réinitialiser l'application
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">À propos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Version</span>
                    <span>1.0.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dernière mise à jour</span>
                    <span>14 septembre 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Développé par</span>
                    <span>UAC Tech</span>
                  </div>
                  
                  <div className="pt-3 border-t border-border">
                    <Button variant="outline" className="w-full">
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Centre d'aide
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}