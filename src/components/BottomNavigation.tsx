import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { 
  Home, 
  Users, 
  Calendar,
  MessageCircle,
  BarChart3,
  DollarSign,
  Sparkles,
  Bell,
  Settings
} from 'lucide-react';

interface BottomNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  userType: 'admin' | 'professor' | 'student';
  unreadCount?: number;
}

export function BottomNavigation({ currentScreen, onNavigate, userType, unreadCount = 0 }: BottomNavigationProps) {
  
  const getNavigationItems = () => {
    const baseItems = [
      { 
        id: 'dashboard', 
        label: 'Accueil', 
        icon: Home, 
        color: 'text-primary' 
      },
      { 
        id: 'partnerships', 
        label: 'Partenariats', 
        icon: Users, 
        color: 'text-primary' 
      },
      { 
        id: 'projects', 
        label: 'Projets', 
        icon: Calendar, 
        color: 'text-warning' 
      }
    ];

    // Ajouter des éléments spécifiques selon le type d'utilisateur
    if (userType === 'admin') {
      return [
        ...baseItems,
        { 
          id: 'budget-tracking', 
          label: 'Budget', 
          icon: DollarSign, 
          color: 'text-success' 
        },
        { 
          id: 'impact-analysis', 
          label: 'Analyse', 
          icon: BarChart3, 
          color: 'text-ai-blue' 
        }
      ];
    } else if (userType === 'professor') {
      return [
        ...baseItems,
        { 
          id: 'collaboration', 
          label: 'Collaboration', 
          icon: MessageCircle, 
          color: 'text-ai-blue' 
        },
        { 
          id: 'ai-recommendations', 
          label: 'IA', 
          icon: Sparkles, 
          color: 'text-ai-blue' 
        }
      ];
    } else {
      return [
        ...baseItems,
        { 
          id: 'collaboration', 
          label: 'Collaboration', 
          icon: MessageCircle, 
          color: 'text-ai-blue' 
        },
        { 
          id: 'notifications', 
          label: 'Notifications', 
          icon: Bell, 
          color: 'text-destructive',
          badge: unreadCount > 0 ? unreadCount : undefined
        }
      ];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 max-w-sm mx-auto"
    >
      <div className="bg-white/95 backdrop-blur-sm border-t border-primary/10 px-2 py-2 shadow-lg">
        <div className="flex items-center justify-around">
          {navigationItems.map((item, index) => {
            const IconComponent = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onNavigate(item.id)}
                  className={`flex flex-col items-center space-y-1 h-auto p-2 min-w-[60px] transition-all ${
                    isActive 
                      ? 'bg-primary text-white shadow-lg' 
                      : `hover:bg-primary/10 ${item.color}`
                  }`}
                >
                  <div className="relative">
                    <IconComponent className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                    {item.badge && !isActive && (
                      <Badge 
                        className="absolute -top-2 -right-2 w-4 h-4 p-0 flex items-center justify-center text-xs bg-destructive animate-pulse-gentle"
                      >
                        {item.badge > 9 ? '9+' : item.badge}
                      </Badge>
                    )}
                  </div>
                  <span className={`text-xs font-medium ${isActive ? 'text-white' : 'text-muted-foreground'}`}>
                    {item.label}
                  </span>
                </Button>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-primary rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* iOS-style home indicator */}
      <div className="flex justify-center py-2 bg-white/95">
        <div className="w-32 h-1 bg-muted-foreground/30 rounded-full"></div>
      </div>
    </motion.div>
  );
}