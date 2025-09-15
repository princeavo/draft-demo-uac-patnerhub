import React, { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider, useTheme } from './components/ui/theme-provider';
import { ThemeScript } from './components/ThemeScript';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { Dashboard } from './components/Dashboard';
import { PartnershipManagement } from './components/PartnershipManagement';
import { ProjectTracking } from './components/ProjectTracking';
import { CollaborationHub } from './components/CollaborationHub';
import { NotificationCenter } from './components/NotificationCenter';
import { AIRecommendations } from './components/AIRecommendations';
import { ImpactAnalysis } from './components/ImpactAnalysis';
import { BudgetTracking } from './components/BudgetTracking';
import { SettingsScreen } from './components/SettingsScreen';
import { BottomNavigation } from './components/BottomNavigation';

type UserType = 'admin' | 'professor' | 'student';
type Screen = 'splash' | 'login' | 'onboarding' | 'dashboard' | 'partnerships' | 'projects' | 'collaboration' | 'notifications' | 'ai-recommendations' | 'impact-analysis' | 'budget-tracking' | 'settings';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [userType, setUserType] = useState<UserType | null>(null);
  const [isFirstTime, setIsFirstTime] = useState(true);
  const { theme, toggleTheme } = useTheme();

  // Screens that should show bottom navigation
  const screensWithBottomNav = ['dashboard', 'partnerships', 'projects', 'collaboration', 'notifications', 'ai-recommendations', 'impact-analysis', 'budget-tracking'];
  
  // Mock notification count
  const unreadNotifications = 3;

  // Check if it's the user's first time
  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem('uac-partnerhub-onboarded');
    const savedUserType = localStorage.getItem('uac-partnerhub-usertype') as UserType;
    const isLoggedIn = localStorage.getItem('uac-partnerhub-logged-in');
    
    if (hasCompletedOnboarding === 'true' && savedUserType) {
      setUserType(savedUserType);
      setIsFirstTime(false);
      
      // If user is logged in, go to dashboard, otherwise to login
      if (isLoggedIn === 'true') {
        setTimeout(() => setCurrentScreen('dashboard'), 2000);
      } else {
        setTimeout(() => setCurrentScreen('login'), 2000);
      }
    } else {
      // Show splash screen for new users
      setTimeout(() => setCurrentScreen('onboarding'), 4000);
    }
  }, []);

  const handleOnboardingComplete = (selectedUserType: UserType) => {
    setUserType(selectedUserType);
    setCurrentScreen('login');
    localStorage.setItem('uac-partnerhub-onboarded', 'true');
    localStorage.setItem('uac-partnerhub-usertype', selectedUserType);
  };

  const handleLogin = (selectedUserType: UserType) => {
    setUserType(selectedUserType);
    setCurrentScreen('dashboard');
    localStorage.setItem('uac-partnerhub-onboarded', 'true');
    localStorage.setItem('uac-partnerhub-usertype', selectedUserType);
    localStorage.setItem('uac-partnerhub-logged-in', 'true');
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => setCurrentScreen(isFirstTime ? 'onboarding' : 'login')} />;
      
      case 'login':
        return <LoginScreen onLogin={handleLogin} preSelectedRole={userType || undefined} />;
      
      case 'onboarding':
        return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      
      case 'dashboard':
        return (
          <Dashboard 
            userType={userType!} 
            onNavigate={handleNavigate}
            isDarkMode={theme === 'dark'}
            onToggleDarkMode={toggleTheme}
          />
        );
      
      case 'partnerships':
        return <PartnershipManagement onNavigate={handleNavigate} />;
      
      case 'projects':
        return <ProjectTracking onNavigate={handleNavigate} />;
      
      case 'collaboration':
        return <CollaborationHub onNavigate={handleNavigate} />;
      
      case 'notifications':
        return <NotificationCenter onNavigate={handleNavigate} />;
      
      case 'ai-recommendations':
        return <AIRecommendations onNavigate={handleNavigate} />;
      
      case 'impact-analysis':
        return <ImpactAnalysis onNavigate={handleNavigate} />;
      
      case 'budget-tracking':
        return <BudgetTracking onNavigate={handleNavigate} />;
      
      case 'settings':
        return (
          <SettingsScreen 
            onNavigate={handleNavigate}
            userType={userType!}
            isDarkMode={theme === 'dark'}
            onToggleDarkMode={toggleTheme}
          />
        );
      
      default:
        return (
          <Dashboard 
            userType={userType!} 
            onNavigate={handleNavigate} 
            isDarkMode={theme === 'dark'} 
            onToggleDarkMode={toggleTheme} 
          />
        );
    }
  };

  return (
    <div className="w-full min-h-screen max-w-sm mx-auto bg-background">
      {renderScreen()}
      {screensWithBottomNav.includes(currentScreen) && userType && (
        <BottomNavigation 
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          userType={userType}
          unreadCount={unreadNotifications}
        />
      )}
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ThemeScript />
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </>
  );
}