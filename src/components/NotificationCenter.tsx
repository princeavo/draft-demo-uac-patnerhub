import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Bell, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  Sparkles,
  Filter,
  Trash2,
  Circle,
  Archive,
  Settings,
  Calendar,
  DollarSign,
  Users,
  TrendingUp
} from 'lucide-react';

interface NotificationCenterProps {
  onNavigate: (screen: string) => void;
}

const mockNotifications = [
  {
    id: 1,
    type: 'alert',
    category: 'budget',
    title: 'Budget dépassé',
    message: 'Le projet Innovation IA a dépassé 90% de son budget alloué',
    details: 'Budget utilisé: 31,500€ / 35,000€',
    time: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: false,
    priority: 'high',
    actionRequired: true,
    partnership: 'Université de Montréal',
    project: 'Projet Innovation IA'
  },
  {
    id: 2,
    type: 'ai',
    category: 'recommendation',
    title: 'Nouvelle recommandation IA',
    message: 'Opportunité de partenariat détectée avec UQAM',
    details: 'Correspondance à 94% avec vos critères de recherche',
    time: new Date(Date.now() - 4 * 60 * 60 * 1000),
    isRead: false,
    priority: 'medium',
    actionRequired: false,
    partnership: 'UQAM',
    project: null
  },
  {
    id: 3,
    type: 'success',
    category: 'project',
    title: 'Projet approuvé',
    message: 'Le projet Blockchain a été validé par l\'équipe',
    details: 'Démarrage prévu le 15 novembre 2024',
    time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    isRead: true,
    priority: 'medium',
    actionRequired: false,
    partnership: 'École Polytechnique',
    project: 'Recherche Blockchain'
  },
  {
    id: 4,
    type: 'info',
    category: 'deadline',
    title: 'Échéance approche',
    message: 'Rapport trimestriel à remettre dans 5 jours',
    details: 'Date limite: 30 novembre 2024',
    time: new Date(Date.now() - 6 * 60 * 60 * 1000),
    isRead: false,
    priority: 'medium',
    actionRequired: true,
    partnership: 'HEC Montréal',
    project: 'Formation Entrepreneuriat'
  },
  {
    id: 5,
    type: 'alert',
    category: 'team',
    title: 'Nouveau membre d\'équipe',
    message: 'Sarah Chen a rejoint l\'équipe Blockchain',
    details: 'Rôle: Développeuse Frontend',
    time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    isRead: true,
    priority: 'low',
    actionRequired: false,
    partnership: 'École Polytechnique',
    project: 'Recherche Blockchain'
  },
  {
    id: 6,
    type: 'ai',
    category: 'optimization',
    title: 'Optimisation suggérée',
    message: 'Réorganiser les tâches pourrait accélérer le projet de 15%',
    details: 'Analyse basée sur les performances passées',
    time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    isRead: false,
    priority: 'low',
    actionRequired: false,
    partnership: 'Université de Montréal',
    project: 'Projet Innovation IA'
  }
];

export function NotificationCenter({ onNavigate }: NotificationCenterProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [notifications, setNotifications] = useState(mockNotifications);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle className="w-4 h-4" />;
      case 'success': return <CheckCircle2 className="w-4 h-4" />;
      case 'ai': return <Sparkles className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'alert': return 'text-destructive bg-destructive/10';
      case 'success': return 'text-green-500 bg-green-500/10';
      case 'ai': return 'text-ai-blue bg-ai-blue/10';
      default: return 'text-muted-foreground bg-muted/50';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive text-destructive-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'budget': return <DollarSign className="w-3 h-3" />;
      case 'project': return <TrendingUp className="w-3 h-3" />;
      case 'team': return <Users className="w-3 h-3" />;
      case 'deadline': return <Calendar className="w-3 h-3" />;
      default: return <Info className="w-3 h-3" />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'À l\'instant';
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return 'Hier';
    if (diffInDays < 7) return `Il y a ${diffInDays} jours`;
    return date.toLocaleDateString();
  };

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAsUnread = (id: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: false } : notif
      )
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifications.filter(notif => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'unread') return !notif.isRead;
    if (selectedFilter === 'action') return notif.actionRequired;
    return notif.type === selectedFilter;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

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
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-semibold">Notifications</h1>
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="w-5 h-5 p-0 flex items-center justify-center text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{filteredNotifications.length} notifications</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'Tous', count: notifications.length },
            { id: 'unread', label: 'Non lues', count: unreadCount },
            { id: 'action', label: 'Action requise', count: notifications.filter(n => n.actionRequired).length },
            { id: 'ai', label: 'IA', count: notifications.filter(n => n.type === 'ai').length },
            { id: 'alert', label: 'Alertes', count: notifications.filter(n => n.type === 'alert').length }
          ].map((filter) => (
            <Button
              key={filter.id}
              variant={selectedFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter(filter.id)}
              className="whitespace-nowrap"
            >
              {filter.label} {filter.count > 0 && `(${filter.count})`}
            </Button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`border-0 shadow-sm hover:shadow-md transition-smooth ${
                !notification.isRead ? 'ring-1 ring-primary/20 bg-primary/5' : ''
              }`}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${getNotificationColor(notification.type)}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className={`font-semibold ${!notification.isRead ? 'text-primary' : ''}`}>
                              {notification.title}
                            </h3>
                            <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{notification.message}</p>
                          {notification.details && (
                            <p className="text-xs text-muted-foreground">{notification.details}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        {!notification.isRead ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                            className="w-8 h-8 p-0"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsUnread(notification.id)}
                            className="w-8 h-8 p-0"
                          >
                            <Circle className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="w-8 h-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          {getCategoryIcon(notification.category)}
                          <span className="capitalize">{notification.category}</span>
                        </div>
                        {notification.partnership && (
                          <span>• {notification.partnership}</span>
                        )}
                        {notification.project && (
                          <span>• {notification.project}</span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(notification.time)}
                      </span>
                    </div>

                    {/* Action Button */}
                    {notification.actionRequired && (
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                        Voir les détails
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Aucune notification</h3>
            <p className="text-muted-foreground">
              {selectedFilter === 'all' 
                ? 'Vous êtes à jour !' 
                : 'Aucune notification ne correspond à ce filtre'
              }
            </p>
          </motion.div>
        )}

        {/* Quick Actions */}
        {unreadCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-4 left-4 right-4 max-w-sm mx-auto"
          >
            <Card className="border-0 shadow-lg bg-card/95 backdrop-blur-sm">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{unreadCount} non lues</span>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setNotifications(prev => 
                          prev.map(notif => ({ ...notif, isRead: true }))
                        );
                      }}
                    >
                      Tout marquer comme lu
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}