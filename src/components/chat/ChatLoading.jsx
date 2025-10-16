import { motion } from 'framer-motion';

export function ChatLoading({ isConnected, message }) {
  // Determine the text based on the connection state or custom message
  const loadingText = message || (isConnected 
    ? 'Joining ephemeral room...' 
    : 'Establishing connection...');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center bg-background"
    >
      <div className="text-center p-6 bg-card rounded-xl shadow-2xl border border-primary/20">
        
        {/* Animated Loading Spinner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"
        ></motion.div>

        {/* Loading Message */}
        <p className="text-lg text-foreground font-semibold mb-2">
          {loadingText}
        </p>

        {/* Subtext to reinforce the brand's core value */}
        <p className="text-sm text-muted-foreground">
          Your private space is loading **now**.
        </p>
      </div>
    </motion.div>
  );
}
