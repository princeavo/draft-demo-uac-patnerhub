import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  MessageCircle, 
  Send, 
  Paperclip, 
  Users, 
  Video,
  Phone,
  Search,
  Plus,
  MoreHorizontal,
  File,
  Image,
  Calendar,
  Clock
} from 'lucide-react';

interface CollaborationHubProps {
  onNavigate: (screen: string) => void;
}

const mockConversations = [
  {
    id: 1,
    name: 'Projet Innovation IA',
    partnership: 'Université de Montréal',
    participants: [
      { name: 'Dr. Marie Dubois', avatar: '', role: 'Professeur', online: true },
      { name: 'Jean Smith', avatar: '', role: 'Étudiant', online: true },
      { name: 'Lisa Wong', avatar: '', role: 'Chercheuse', online: false }
    ],
    lastMessage: {
      sender: 'Dr. Marie Dubois',
      content: 'Parfait ! Les résultats préliminaires sont très encourageants.',
      timestamp: '10:30',
      type: 'text'
    },
    unreadCount: 2,
    type: 'project'
  },
  {
    id: 2,
    name: 'Équipe Blockchain',
    partnership: 'École Polytechnique',
    participants: [
      { name: 'Prof. Jean Tremblay', avatar: '', role: 'Professeur', online: true },
      { name: 'Alex Martin', avatar: '', role: 'Développeur', online: true },
      { name: 'Sarah Chen', avatar: '', role: 'Étudiante', online: false }
    ],
    lastMessage: {
      sender: 'Alex Martin',
      content: 'J\'ai partagé le prototype, n\'hésitez pas à tester',
      timestamp: '09:45',
      type: 'file'
    },
    unreadCount: 0,
    type: 'team'
  },
  {
    id: 3,
    name: 'Formation HEC',
    partnership: 'HEC Montréal',
    participants: [
      { name: 'Mme. Sophie Martin', avatar: '', role: 'Formatrice', online: false },
      { name: 'David Brown', avatar: '', role: 'Coordinateur', online: true }
    ],
    lastMessage: {
      sender: 'David Brown',
      content: 'Réunion prévue demain à 14h pour faire le bilan',
      timestamp: 'Hier',
      type: 'text'
    },
    unreadCount: 1,
    type: 'partnership'
  }
];

const mockMessages = [
  {
    id: 1,
    sender: 'Dr. Marie Dubois',
    content: 'Bonjour équipe ! J\'espère que vous allez bien. Je voulais faire un point sur l\'avancement du projet.',
    timestamp: '09:00',
    type: 'text',
    isMe: false
  },
  {
    id: 2,
    sender: 'Moi',
    content: 'Bonjour ! Tout va bien de mon côté. J\'ai terminé l\'analyse des données comme prévu.',
    timestamp: '09:15',
    type: 'text',
    isMe: true
  },
  {
    id: 3,
    sender: 'Jean Smith',
    content: 'Excellente nouvelle ! J\'ai aussi quelques insights intéressants à partager.',
    timestamp: '09:20',
    type: 'text',
    isMe: false
  },
  {
    id: 4,
    sender: 'Jean Smith',
    content: 'rapport_analyse_q3.pdf',
    timestamp: '09:21',
    type: 'file',
    isMe: false
  },
  {
    id: 5,
    sender: 'Dr. Marie Dubois',
    content: 'Parfait ! Les résultats préliminaires sont très encourageants.',
    timestamp: '10:30',
    type: 'text',
    isMe: false
  }
];

const recentFiles = [
  { name: 'Rapport_Q3_2024.pdf', type: 'pdf', shared: 'Dr. Marie Dubois', date: '2 heures' },
  { name: 'Presentation_IA.pptx', type: 'presentation', shared: 'Jean Smith', date: '1 jour' },
  { name: 'Dataset_Analysis.xlsx', type: 'excel', shared: 'Lisa Wong', date: '3 jours' }
];

export function CollaborationHub({ onNavigate }: CollaborationHubProps) {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'project': return 'bg-primary text-primary-foreground';
      case 'team': return 'bg-ai-blue text-ai-blue-foreground';
      case 'partnership': return 'bg-warning text-warning-foreground';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'project': return 'Projet';
      case 'team': return 'Équipe';
      case 'partnership': return 'Partenariat';
      default: return type;
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return '📄';
      case 'presentation': return '📊';
      case 'excel': return '📈';
      case 'image': return '🖼️';
      default: return '📎';
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would send the message
      setNewMessage('');
    }
  };

  const filteredConversations = mockConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.partnership.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b px-4 py-3 flex-shrink-0">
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
              <h1 className="text-lg font-semibold">Collaboration</h1>
              <p className="text-sm text-muted-foreground">Communication en temps réel</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
              <Phone className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {/* Current Conversation Header */}
        {selectedConversation && (
          <div className="bg-card border-b px-4 py-3 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-2">
                  {selectedConversation.participants.slice(0, 3).map((participant, index) => (
                    <div key={index} className="relative">
                      <Avatar className="w-8 h-8 border-2 border-background">
                        <AvatarImage src={participant.avatar} />
                        <AvatarFallback className="text-xs">
                          {getInitials(participant.name)}
                        </AvatarFallback>
                      </Avatar>
                      {participant.online && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                      )}
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-semibold">{selectedConversation.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedConversation.participants.filter(p => p.online).length} en ligne
                  </p>
                </div>
              </div>
              <Badge className={getTypeColor(selectedConversation.type)}>
                {getTypeText(selectedConversation.type)}
              </Badge>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {mockMessages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.isMe 
                  ? 'bg-primary text-primary-foreground ml-12' 
                  : 'bg-card shadow-sm mr-12'
              }`}>
                {!message.isMe && (
                  <p className="text-xs font-medium mb-1 text-primary">{message.sender}</p>
                )}
                {message.type === 'file' ? (
                  <div className="flex items-center space-x-2">
                    <File className="w-4 h-4" />
                    <span className="text-sm">{message.content}</span>
                  </div>
                ) : (
                  <p className="text-sm">{message.content}</p>
                )}
                <p className={`text-xs mt-1 ${message.isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  {message.timestamp}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-card border-t px-4 py-3 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="w-9 h-9 p-0">
              <Paperclip className="w-4 h-4" />
            </Button>
            <div className="flex-1 relative">
              <Input
                placeholder="Tapez votre message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="pr-12"
              />
              <Button
                size="sm"
                onClick={handleSendMessage}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 w-8 h-8 p-0 bg-primary hover:bg-primary/90"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Conversations Drawer (would be a separate view in mobile) */}
      <div className="hidden">
        <div className="p-4 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Active Conversations */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Conversations
            </h3>
            {filteredConversations.map((conversation, index) => (
              <motion.div
                key={conversation.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card 
                  className={`cursor-pointer transition-smooth hover:shadow-md ${
                    selectedConversation?.id === conversation.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex -space-x-1">
                        {conversation.participants.slice(0, 2).map((participant, idx) => (
                          <Avatar key={idx} className="w-8 h-8 border-2 border-background">
                            <AvatarImage src={participant.avatar} />
                            <AvatarFallback className="text-xs">
                              {getInitials(participant.name)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium truncate">{conversation.name}</h4>
                          {conversation.unreadCount > 0 && (
                            <Badge variant="destructive" className="w-5 h-5 p-0 flex items-center justify-center text-xs">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.lastMessage.content}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <Badge variant="outline" className={getTypeColor(conversation.type)}>
                            {getTypeText(conversation.type)}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {conversation.lastMessage.timestamp}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Recent Files */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Fichiers Récents
            </h3>
            {recentFiles.map((file, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card className="cursor-pointer hover:shadow-md transition-smooth">
                  <CardContent className="p-3">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{getFileIcon(file.type)}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{file.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Partagé par {file.shared}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">{file.date}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}