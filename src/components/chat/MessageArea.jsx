// src/components/chat/MessageArea.tsx

import { useRef, useEffect, useState, useCallback, RefObject } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import { MessageComponent } from './MessageComponent'
import { TypingIndicator } from './TypingIndicator'

// Helper to safely get the scrollable element (the viewport) from the ScrollArea wrapper
const getScrollElement = (ref) => {
    // Assuming shadcn/ui ScrollArea structure where the viewport is the first child
    // This is a common pattern for styled scroll components.
    return ref.current?.firstChild;
}

export function MessageArea({
  messages,
  currentUserId,
  typingUsers,
  onReaction,
  onReply,
  getRepliedMessage,
  scrollAreaRef // Using the ref passed from the parent
}) {
  const messagesEndRef = useRef(null)
  const [showScrollButton, setShowScrollButton] = useState(false)

  // Auto-scroll function
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // Visibility logic for the scroll button (FIX for TypeError)
  const handleScroll = (event) => {
    // event.currentTarget is the actual scrollable div (the viewport)
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 100
    setShowScrollButton(!isAtBottom)
  }

  // Auto-scroll on new message
  useEffect(() => {
    const element = getScrollElement(scrollAreaRef);
    if (element) {
        const { scrollHeight, scrollTop, clientHeight } = element;
        const isAtBottom = scrollHeight - scrollTop - clientHeight < 200; 
        
        // Only auto-scroll if the user is already near the bottom
        if (isAtBottom) {
             scrollToBottom();
        }
    }
  // The dependency array should include scrollAreaRef and messages
  }, [messages, scrollAreaRef, scrollToBottom]); 

  return (
    <div className="flex-1 relative overflow-hidden">
      {/* NOTE: We attach the native onScroll to the ScrollArea's viewport 
        The ScrollArea component needs to be configured so that onScroll targets the scrollable div.
        If your ScrollArea only exposes `onScrollCapture` (as in your original code), 
        we must assume it targets the wrapper, and then adjust logic.
        
        Using the onScrollCapture from the original code:
      */}
      <ScrollArea 
        className="h-full chat-scrollbar" 
        ref={scrollAreaRef} // Cast ref to any for ScrollArea component
        onScrollCapture={handleScroll} // Use the robust handleScroll logic
      >
        <div className="p-4 space-y-3 pt-6">
          {/* Ephemeral Notice (UI Improvement) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-sm text-muted-foreground bg-primary/5 p-3 rounded-xl border border-primary/20 mb-4 font-medium"
          >
            ⏳ **Ephemeral Chat:** All messages are temporary and will self-destruct.
          </motion.div>
          
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <MessageComponent
                key={msg.id}
                message={msg}
                currentUserId={currentUserId}
                onReaction={onReaction}
                onReply={onReply}
                repliedMessage={msg.replyTo ? getRepliedMessage(msg.replyTo) : undefined}
              />
            ))}
          </AnimatePresence>
          
          <TypingIndicator typingUsers={typingUsers} />
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </ScrollArea>

      {/* Scroll to bottom button */}
      <AnimatePresence>
        {showScrollButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-4 right-4 z-10"
          >
            <Button
              size="icon"
              onClick={scrollToBottom}
              className="rounded-full shadow-xl bg-primary hover:bg-primary/90 transition-all"
              aria-label="Scroll to bottom"
            >
              <ChevronDown className="w-5 h-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}