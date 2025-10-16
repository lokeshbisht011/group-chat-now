// src/components/home/FeatureCards.tsx

import { motion } from 'framer-motion'
import { Clock, Users, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: "Instant & Ephemeral",
    description: "Chats auto-expire after a short duration, ensuring your conversations stay private and temporary.",
  },
  {
    icon: Users,
    title: "Zero Setup",
    description: "No accounts, no emails, no installations. Just enter a nickname and start chatting immediately.",
  },
  {
    icon: Sparkles,
    title: "Real-time & Quick",
    description: "Lightning-fast messaging designed for quick collaborations, spontaneous planning, and live events.",
  },
]

export function FeatureCards() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4, staggerChildren: 0.1 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto"
    >
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
          className="flex flex-col items-center p-6 rounded-xl bg-card border hover:shadow-lg transition-shadow duration-300"
        >
          <feature.icon className="w-8 h-8 text-primary mb-3" />
          <h3 className="font-bold mb-2 text-lg">{feature.title}</h3>
          <p className="text-sm text-muted-foreground text-center">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </motion.div>
  )
}