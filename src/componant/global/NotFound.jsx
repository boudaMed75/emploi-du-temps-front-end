import React from 'react';
import { motion } from 'framer-motion';
import { Search, AlertCircle, RotateCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export default function NotFound() {
  const navigate = useNavigate();
  

  return (
    <motion.div
      className="flex items-center justify-center min-h-[60vh] p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full max-w-md relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-destructive/10 rounded-full blur-xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-xl" />

        <CardContent className="flex flex-col items-center justify-center p-8 gap-6 text-center relative z-10">
          {/* Animated Icon with pulse effect */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
          >
            <div className="relative">
              <AlertCircle 
                size={80} 
                className="text-destructive" 
                strokeWidth={1.5}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-destructive/10"
                animate={{
                  scale: [1, 1.5, 1.8],
                  opacity: [0.7, 0.4, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
              />
            </div>
          </motion.div>

          {/* Text with staggered animation */}
          <motion.div className="space-y-2">
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <CardTitle className="text-2xl font-bold tracking-tight">
                Contenu non trouvé
              </CardTitle>
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <CardDescription className="text-lg text-muted-foreground">
                Aucun résultat ne correspond à votre recherche
              </CardDescription>
            </motion.div>
          </motion.div>

          {/* Action buttons with tooltips */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="destructive"
                  className="w-full gap-2"
                  onClick={() => window.location.reload()}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <RotateCw size={18} />
                  Réessayer
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Recharger la page</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  onClick={() => navigate('/')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Home size={18} />
                  Accueil
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Retour à la page d'accueil</p>
              </TooltipContent>
            </Tooltip>
          </motion.div>
        </CardContent>

        {/* Footer with subtle help text */}
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Code d'erreur: 404 | Essayez une autre recherche
          </p>
        </CardFooter>
      </Card>
    </motion.div>
  );
}