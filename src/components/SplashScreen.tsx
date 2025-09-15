import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Progress } from './ui/progress';
import { Sparkles, Users, BookOpen } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-green flex flex-col items-center justify-center p-4 geometric-pattern">
      {/* Logo Container */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          duration: 0.8, 
          type: "spring", 
          stiffness: 100,
          delay: 0.2
        }}
        className="relative mb-8"
      >
        <div className="w-56 h-56 bg-white rounded-3xl shadow-2xl flex items-center justify-center relative overflow-hidden">
          {/* Background geometric pattern */}
          <div className="absolute inset-0 geometric-pattern opacity-20"></div>
          
          {/* Main logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="relative z-10 text-center"
          >
            <div className="w-20 h-20 bg-primary rounded-2xl mx-auto mb-4 flex items-center justify-center animate-geometric-growth">
              <Users className="w-10 h-10 text-white" />
            </div>
            <div className="text-primary font-bold text-xl">UAC</div>
            <div className="text-primary text-sm">PartnerHub</div>
          </motion.div>

          {/* Floating elements */}
          <motion.div
            className="absolute top-4 right-4 w-8 h-8 bg-warning/20 rounded-full flex items-center justify-center"
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-4 h-4 text-warning" />
          </motion.div>

          <motion.div
            className="absolute bottom-4 left-4 w-6 h-6 bg-ai-blue/20 rounded-full flex items-center justify-center"
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <BookOpen className="w-3 h-3 text-ai-blue" />
          </motion.div>
        </div>
      </motion.div>

      {/* App Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-white text-3xl font-bold mb-2">
          UAC PartnerHub
        </h1>
        <p className="text-white/80 text-lg">
          Gérez vos Partenariats Académiques
        </p>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.8, type: "spring" }}
          className="mt-4 px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm inline-block"
        >
          <span className="text-white text-sm font-medium">
            Université d'Abomey-Calavi
          </span>
        </motion.div>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.4 }}
        className="w-full max-w-xs"
      >
        <div className="bg-white/20 rounded-full p-1 backdrop-blur-sm">
          <Progress 
            value={progress} 
            className="h-2 bg-transparent"
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-white/60 text-sm text-center mt-3"
        >
          Chargement... {Math.round(progress)}%
        </motion.p>
      </motion.div>

      {/* Bottom decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-white/40 rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              delay: i * 0.2 
            }}
          />
        ))}
      </motion.div>

      {/* Geometric decorations */}
      <div className="absolute top-20 left-8 w-4 h-4 border-2 border-white/30 rotate-45"></div>
      <div className="absolute top-32 right-12 w-6 h-6 border-2 border-white/20 rounded-full"></div>
      <div className="absolute bottom-32 left-12 w-3 h-8 bg-white/20 rounded-full"></div>
      <div className="absolute bottom-40 right-8 w-5 h-5 bg-white/30 transform rotate-45"></div>
    </div>
  );
}