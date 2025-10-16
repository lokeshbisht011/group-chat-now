// src/components/home/HeroSection.tsx

import { motion } from 'framer-motion'
import { MessageSquare, Clock, Users, Zap } from 'lucide-react'
import { FeatureCards } from './FeatureCards'

export function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16 pt-8"
    >
      {/* Updated Main Icon/Logo */}
      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-3xl mb-6 shadow-xl"
      >
        <Zap className="w-12 h-12 text-primary animate-pulse" />
      </motion.div>
      
      {/* Updated Title and Subtitle */}
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent mb-4">
        GroupChat Now
      </h1>
      
      <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-normal font-light">
        The simplest way to connect. Create an **ephemeral group chat** that self-destructs when the conversation is over.
      </p>

    </motion.div>
  )
}