import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send, Smile, Reply } from 'lucide-react'
import { EmojiPicker } from './EmojiPicker' // Assuming this is built separately

export function ChatComposer({
  message,
  setMessage,
  onSend,
  replyToId,
  onCancelReply,
  repliedMessage,
}) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)

  const handleEmojiSelect = (emoji) => {
    setMessage(message + emoji)
    setShowEmojiPicker(false)
  }

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-t bg-card shadow-inner p-3 md:p-4"
    >
      {/* Reply Preview */}
      <AnimatePresence>
        {replyToId && repliedMessage && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-l-4 border-primary/60 bg-muted/50 pl-3 pr-2 py-2 mb-3 rounded-md overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col text-sm truncate w-full">
                <div className="flex items-center text-primary font-semibold mb-0.5">
                    <Reply className="w-3 h-3 mr-1" />
                    Replying to {repliedMessage.username}
                </div>
                <span className="text-muted-foreground line-clamp-1 italic text-xs">
                  {repliedMessage.content}
                </span>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onCancelReply}
                className="w-6 h-6 shrink-0 ml-2 text-muted-foreground"
              >
                ✕
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-end space-x-2">
        {/* Emoji Picker */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="shrink-0 text-muted-foreground hover:text-primary transition-colors w-10 h-10 md:w-12 md:h-12"
            aria-label="Toggle Emoji Picker"
          >
            <Smile className="w-5 h-5" />
          </Button>
          
          {showEmojiPicker && (
            <div className="absolute bottom-full mb-3 left-0 z-20">
              <EmojiPicker onEmojiSelect={handleEmojiSelect} />
            </div>
          )}
        </div>

        {/* Text Input */}
        <Input
          placeholder="Type your ephemeral message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) =>
            e.key === "Enter" && !e.shiftKey && onSend()
          }
          className="flex-1 h-10 md:h-12 text-base rounded-full px-5"
          maxLength={1000}
        />

        {/* Send Button */}
        <Button
          onClick={onSend}
          disabled={!message.trim()}
          size="icon"
          className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full shadow-lg"
          aria-label="Send Message"
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  )
}