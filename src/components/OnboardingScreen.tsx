import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft,
  Sparkles, 
  TrendingUp, 
  MessageCircle,
  BarChart3,
  Target,
  Award,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: (userType: 'admin' | 'professor' | 'student') => void;
}

const personas = [
  {
    id: 'admin' as const,
    title: 'Administrateur',
    name: 'Dr. Akpovo',
    description: 'Supervisez et gérez tous les partenariats académiques',
    icon: Users,
    color: 'bg-primary',
    gradient: 'from-primary to-primary/80',
    avatar: '👨‍💼',
    features: [
      'Tableau de bord complet avec KPIs',
      'Gestion avancée des budgets',
      'Supervision des équipes',
      'Rapports détaillés et exports'
    ],
    greeting: 'Bonjour Dr. Akpovo ! En tant qu\'administrateur, vous avez accès à tous les outils de gestion.',
    demo: 'Créez des partenariats, supervisez les budgets, et générez des rapports en quelques clics.'
  },
  {
    id: 'professor' as const,
    title: 'Professeur',
    name: 'Prof. Koffi',
    description: 'Créez et pilotez vos projets de recherche collaboratifs',
    icon: GraduationCap,
    color: 'bg-warning',
    gradient: 'from-warning to-warning/80',
    avatar: '👩‍🏫',
    features: [
      'Création de projets innovants',
      'Collaboration avec partenaires',
      'Suivi des étudiants participants',
      'Gestion des ressources pédagogiques'
    ],
    greeting: 'Bonjour Prof. Koffi ! Transformez vos idées de recherche en projets collaboratifs.',
    demo: 'Initiez des collaborations, suivez vos projets, et encadrez vos étudiants efficacement.'
  },
  {
    id: 'student' as const,
    title: 'Étudiant',
    name: 'Marina',
    description: 'Participez aux projets et développez vos compétences',
    icon: BookOpen,
    color: 'bg-ai-blue',
    gradient: 'from-ai-blue to-ai-blue/80',
    avatar: '👩‍🎓',
    features: [
      'Accès aux projets disponibles',
      'Collaboration en équipe',
      'Suivi de votre progression',
      'Communication avec encadrants'
    ],
    greeting: 'Salut Marina ! Rejoignez des projets passionnants et développez vos compétences.',
    demo: 'Explorez les opportunités, collaborez avec vos pairs, et suivez votre évolution.'
  }
];

const onboardingSteps = [
  {
    title: 'Bienvenue sur UAC PartnerHub',
    subtitle: 'Choisissez votre persona pour une expérience personnalisée',
    icon: Sparkles,
    content: 'personas'
  },
  {
    title: 'Gestion Intelligente',
    subtitle: 'Simplifiez vos partenariats académiques',
    icon: Target,
    content: 'demo'
  },
  {
    title: 'Collaboration Temps Réel',
    subtitle: 'Travaillez ensemble, où que vous soyez',
    icon: MessageCircle,
    content: 'collaboration'
  },
  {
    title: 'Analyses Avancées',
    subtitle: 'Prenez des décisions éclairées avec l\'IA',
    icon: BarChart3,
    content: 'analytics'
  },
  {
    title: 'Prêt à Commencer !',
    subtitle: 'Votre espace personnalisé vous attend',
    icon: Award,
    content: 'complete'
  }
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPersona, setSelectedPersona] = useState<'admin' | 'professor' | 'student' | null>(null);

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePersonaSelect = (personaId: 'admin' | 'professor' | 'student') => {
    setSelectedPersona(personaId);
    nextStep();
  };

  const handleComplete = () => {
    if (selectedPersona) {
      onComplete(selectedPersona);
    }
  };

  const currentStepData = onboardingSteps[currentStep];
  const currentPersona = selectedPersona ? personas.find(p => p.id === selectedPersona) : null;

  return (
    <div className="min-h-screen bg-gradient-green-light geometric-pattern flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Users className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-primary">UAC PartnerHub</span>
        </div>
        <div className="text-sm text-muted-foreground">
          {currentStep + 1} / {onboardingSteps.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 mb-6">
        <div className="w-full bg-white/50 rounded-full h-2">
          <motion.div
            className="bg-gradient-green h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / onboardingSteps.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="h-full"
          >
            {/* Step Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4"
              >
                {React.createElement(currentStepData.icon, { 
                  className: "w-8 h-8 text-primary animate-geometric-growth" 
                })}
              </motion.div>
              <h1 className="text-2xl font-bold text-primary mb-2">
                {currentStepData.title}
              </h1>
              <p className="text-muted-foreground">
                {currentStepData.subtitle}
              </p>
            </div>

            {/* Step Content */}
            <div className="space-y-6">
              {/* Personas Selection */}
              {currentStepData.content === 'personas' && (
                <div className="space-y-4">
                  {personas.map((persona, index) => {
                    const IconComponent = persona.icon;
                    return (
                      <motion.div
                        key={persona.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + index * 0.1 }}
                      >
                        <Card 
                          className={`border-0 shadow-lg cursor-pointer transition-all hover:shadow-xl ${
                            selectedPersona === persona.id ? 'ring-2 ring-primary bg-primary/5' : 'bg-white/80'
                          }`}
                          onClick={() => handlePersonaSelect(persona.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-4">
                              <div className="flex-shrink-0">
                                <div className={`w-16 h-16 ${persona.color} rounded-2xl flex items-center justify-center relative`}>
                                  <IconComponent className="w-8 h-8 text-white" />
                                  <div className="absolute -bottom-1 -right-1 text-2xl">
                                    {persona.avatar}
                                  </div>
                                </div>
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg">{persona.title}</h3>
                                <p className="text-primary font-medium">{persona.name}</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {persona.description}
                                </p>
                              </div>
                              <ChevronRight className="w-5 h-5 text-muted-foreground" />
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* Demo Content */}
              {currentStepData.content === 'demo' && currentPersona && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                    <CardHeader className="text-center">
                      <div className="text-4xl mb-2">{currentPersona.avatar}</div>
                      <CardTitle>{currentPersona.greeting}</CardTitle>
                      <CardDescription>{currentPersona.demo}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentPersona.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="flex items-center space-x-3"
                          >
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Collaboration Content */}
              {currentStepData.content === 'collaboration' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <Card className="border-0 shadow-lg bg-white/90">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-ai-blue rounded-xl flex items-center justify-center">
                          <MessageCircle className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Chat en Temps Réel</h3>
                          <p className="text-sm text-muted-foreground">Communication fluide entre équipes</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex space-x-2">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                            PA
                          </div>
                          <div className="bg-muted p-2 rounded-lg flex-1">
                            <p className="text-sm">Le nouveau projet avec l'UQAM est validé ! 🎉</p>
                          </div>
                        </div>
                        <div className="flex space-x-2 justify-end">
                          <div className="bg-primary text-white p-2 rounded-lg">
                            <p className="text-sm">Excellent ! Commençons la planification.</p>
                          </div>
                          <div className="w-8 h-8 bg-warning rounded-full flex items-center justify-center text-white text-xs">
                            VU
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/90">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-warning rounded-xl flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Partage de Documents</h3>
                          <p className="text-sm text-muted-foreground">Collaboration sur les ressources partagées</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Analytics Content */}
              {currentStepData.content === 'analytics' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <Card className="border-0 shadow-lg bg-white/90">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-ai-blue rounded-xl flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-white animate-pulse-gentle" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Recommandations IA</h3>
                          <p className="text-sm text-muted-foreground">Insights intelligents pour vos décisions</p>
                        </div>
                      </div>
                      <div className="bg-ai-blue/10 p-4 rounded-lg">
                        <p className="text-sm text-ai-blue">
                          💡 <strong>Suggestion IA:</strong> Votre taux de réussite avec les partenaires technologiques est de 92%. 
                          Considérez explorer plus d'opportunités dans ce domaine.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/90">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-success rounded-xl flex items-center justify-center">
                          <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Tableaux de Bord</h3>
                          <p className="text-sm text-muted-foreground">Visualisations interactives et exports</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-primary">15</div>
                          <div className="text-xs text-muted-foreground">Partenariats</div>
                        </div>
                        <div className="bg-warning/10 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-warning">87%</div>
                          <div className="text-xs text-muted-foreground">Succès</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Complete Content */}
              {currentStepData.content === 'complete' && currentPersona && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-center space-y-6"
                >
                  <div className="text-6xl mb-4">{currentPersona.avatar}</div>
                  <Card className="border-0 shadow-xl bg-white/90">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2">
                        Bienvenue {currentPersona.name} !
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Votre espace {currentPersona.title.toLowerCase()} est prêt. 
                        Commencez à explorer toutes les fonctionnalités adaptées à votre rôle.
                      </p>
                      <div className="flex items-center justify-center space-x-2 text-sm text-primary">
                        <Award className="w-4 h-4" />
                        <span>Configuration personnalisée activée</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center space-x-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Précédent</span>
          </Button>

          {currentStep === onboardingSteps.length - 1 ? (
            <Button
              onClick={handleComplete}
              disabled={!selectedPersona}
              className="bg-gradient-green hover:opacity-90 flex items-center space-x-2"
            >
              <span>Commencer</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              disabled={currentStep === 0 && !selectedPersona}
              className="bg-gradient-green hover:opacity-90 flex items-center space-x-2"
            >
              <span>Suivant</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Skip option */}
        {currentStep < onboardingSteps.length - 1 && selectedPersona && (
          <div className="text-center">
            <button
              onClick={handleComplete}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Passer l'introduction
            </button>
          </div>
        )}
      </div>
    </div>
  );
}