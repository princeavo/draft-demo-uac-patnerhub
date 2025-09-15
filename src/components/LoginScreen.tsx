import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { motion } from 'motion/react';
import { 
  Users, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Shield,
  Sparkles,
  GraduationCap,
  BookOpen,
  ArrowRight,
  XCircle
} from 'lucide-react';

interface LoginScreenProps {
  onLogin: (userType: 'admin' | 'professor' | 'student') => void;
  preSelectedRole?: 'admin' | 'professor' | 'student';
}

const defaultCredentials = {
  admin: {
    email: 'admin@uac.bj',
    password: 'admin123',
    name: 'Dr. Akpovo'
  },
  professor: {
    email: 'prof@uac.bj', 
    password: 'prof123',
    name: 'Prof. Koffi'
  },
  student: {
    email: 'student@uac.bj',
    password: 'student123', 
    name: 'Marina'
  }
};

export function LoginScreen({ onLogin, preSelectedRole }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'professor' | 'student'>(preSelectedRole || 'student');
  const [isLoading, setIsLoading] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Auto-fill credentials when role changes
  useEffect(() => {
    const credentials = defaultCredentials[selectedRole];
    setEmail(credentials.email);
    setPassword(credentials.password);
    setLoginError('');
  }, [selectedRole]);

  const roles = [
    {
      id: 'admin' as const,
      title: 'Administrateur',
      description: 'Gestion complète des partenariats',
      icon: Users,
      color: 'bg-primary',
      gradient: 'from-primary to-primary/80'
    },
    {
      id: 'professor' as const,
      title: 'Professeur',
      description: 'Création et suivi de projets',
      icon: GraduationCap,
      color: 'bg-warning',
      gradient: 'from-warning to-warning/80'
    },
    {
      id: 'student' as const,
      title: 'Étudiant',
      description: 'Participation aux projets',
      icon: BookOpen,
      color: 'bg-ai-blue',
      gradient: 'from-ai-blue to-ai-blue/80'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');
    
    // Validate credentials
    const credentials = defaultCredentials[selectedRole];
    if (email === credentials.email && password === credentials.password) {
      // Simulate authentication delay
      setTimeout(() => {
        setIsLoading(false);
        onLogin(selectedRole);
      }, 1500);
    } else {
      setTimeout(() => {
        setIsLoading(false);
        setLoginError('Email ou mot de passe incorrect');
      }, 1000);
    }
  };

  const quickLogin = (role: 'admin' | 'professor' | 'student') => {
    setSelectedRole(role);
    const credentials = defaultCredentials[role];
    setEmail(credentials.email);
    setPassword(credentials.password);
    setLoginError('');
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(role);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-green-light p-4 geometric-pattern">
      <div className="max-w-sm mx-auto">
        {/* Header with Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 pt-8"
        >
          <div className="w-16 h-16 bg-primary rounded-2xl mx-auto mb-4 flex items-center justify-center animate-geometric-growth">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-primary mb-2">UAC PartnerHub</h1>
          <p className="text-muted-foreground">Connectez-vous à votre espace</p>
        </motion.div>

        {/* Role Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <Label className="text-sm font-medium mb-3 block">Sélectionnez votre rôle</Label>
          <div className="grid grid-cols-3 gap-2">
            {roles.map((role) => {
              const IconComponent = role.icon;
              return (
                <motion.button
                  key={role.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    selectedRole === role.id
                      ? 'border-primary bg-primary/10 shadow-md'
                      : 'border-border bg-white hover:border-primary/50'
                  }`}
                >
                  <div className={`w-8 h-8 ${role.color} rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-xs font-medium text-center">{role.title}</div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-lg">
                {showRegister ? 'Créer un compte' : 'Connexion'}
              </CardTitle>
              <CardDescription>
                {showRegister 
                  ? 'Rejoignez la communauté UAC PartnerHub'
                  : 'Accédez à votre tableau de bord'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email universitaire</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre.email@uac.bj"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 border-primary/20 focus:border-primary"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    💡 Identifiants par défaut remplis automatiquement
                  </p>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password">Mot de passe</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 border-primary/20 focus:border-primary"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Login Error */}
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg"
                  >
                    <div className="flex items-center space-x-2">
                      <XCircle className="w-4 h-4 text-destructive" />
                      <span className="text-sm text-destructive">{loginError}</span>
                    </div>
                  </motion.div>
                )}

                {/* Credentials Info */}
                <div className="p-3 bg-ai-blue/10 border border-ai-blue/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Shield className="w-4 h-4 text-ai-blue mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-ai-blue">Identifiants de démonstration</p>
                      <div className="text-xs text-ai-blue/80 mt-1 space-y-1">
                        <div><strong>Admin:</strong> admin@uac.bj / admin123</div>
                        <div><strong>Prof:</strong> prof@uac.bj / prof123</div>
                        <div><strong>Étudiant:</strong> student@uac.bj / student123</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-green hover:opacity-90 transition-all"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Connexion...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span>{showRegister ? "S'inscrire" : 'Se connecter'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </Button>

                {/* Links */}
                <div className="text-center space-y-2">
                  <button
                    type="button"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Mot de passe oublié ?
                  </button>
                  <div className="text-sm text-muted-foreground">
                    {showRegister ? 'Déjà inscrit ?' : "Pas encore de compte ?"}
                    <button
                      type="button"
                      onClick={() => setShowRegister(!showRegister)}
                      className="text-primary hover:underline ml-1"
                    >
                      {showRegister ? 'Se connecter' : "S'inscrire"}
                    </button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Demo Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-6"
        >
          <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <CardTitle className="text-sm">Accès Démo Rapide</CardTitle>
              </div>
              <p className="text-xs text-muted-foreground">
                Cliquez sur un profil pour vous connecter automatiquement
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {roles.map((role) => {
                const IconComponent = role.icon;
                const credentials = defaultCredentials[role.id];
                return (
                  <Button
                    key={role.id}
                    variant="outline"
                    onClick={() => quickLogin(role.id)}
                    disabled={isLoading}
                    className="w-full justify-start bg-white/50 hover:bg-white/80 border-primary/20 hover:border-primary/40"
                  >
                    <div className={`w-6 h-6 ${role.color} rounded-lg mr-3 flex items-center justify-center`}>
                      <IconComponent className="w-3 h-3 text-white" />
                    </div>
                    <div className="text-left flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{role.title}</div>
                          <div className="text-xs text-muted-foreground">{credentials.name}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {credentials.email}
                        </div>
                      </div>
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-6 mb-8"
        >
          <div className="flex items-center justify-center space-x-2 text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span className="text-sm">Connexion sécurisée UAC</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}