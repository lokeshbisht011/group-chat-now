// src/components/chat/MessageComponent.tsx

import { motion } from 'framer-motion'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { formatTime } from '@/lib/utils'
import { Smile, Reply } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from '@/lib/utils'

const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '💯', '🙏'] // Updated reaction set

export function MessageComponent({ 
  message, 
  currentUserId, 
  onReaction, 
  onReply,
  repliedMessage 
}) {
  const isOwnMessage = message.userId === currentUserId
  const hasReactions = message.reactions && message.reactions.length > 0
  const usernameColor = isOwnMessage ? 'text-primary-foreground' : 'text-primary'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group flex items-start space-x-2 md:space-x-3",
        isOwnMessage && "flex-row-reverse space-x-reverse"
      )}
    >
      {/* Avatar (Hidden on small screens for own messages) */}
      <Avatar 
        className={cn(
            "w-8 h-8 md:w-10 md:h-10 shrink-0",
            isOwnMessage && "hidden sm:flex"
        )}
      >
        <AvatarFallback 
          style={{ backgroundColor: message.avatar.color }}
          className="text-white font-semibold text-xs md:text-sm"
        >
          {message.avatar.initials}
        </AvatarFallback>
      </Avatar>

      <div className={cn(
        "flex flex-col max-w-[80%] md:max-w-[70%]", 
        isOwnMessage ? "items-end" : "items-start"
      )}>
        
        {/* Username and Time (Above Bubble) */}
        <div className={cn(
          "flex items-center mb-1 space-x-2",
          isOwnMessage && "flex-row-reverse space-x-reverse"
        )}>
          <span className={cn("font-semibold text-sm", usernameColor)}>
            {message.username}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTime(new Date(message.timestamp))}
          </span>
        </div>

        <div className="relative">
          {/* Reply Preview (Integrated inside the bubble area) */}
          {repliedMessage && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-2 mb-1 text-xs rounded-lg border-l-4",
                isOwnMessage 
                  ? "bg-primary/20 border-primary/50" 
                  : "bg-muted/50 border-muted-foreground/30"
              )}
            >
              <div className="font-medium truncate text-primary/80">
                Replying to {repliedMessage.username}
              </div>
              <div className="truncate text-muted-foreground italic">
                {repliedMessage.content}
              </div>
            </motion.div>
          )}

          {/* Message Bubble (The core content) */}
          <motion.div
            className={cn(
              "p-3 md:p-3.5 rounded-3xl shadow-md",
              isOwnMessage
                ? "bg-primary text-primary-foreground rounded-br-sm" // Own message style
                : "bg-card border rounded-bl-sm" // Other message style
            )}
          >
            <p className="break-words text-sm md:text-base">{message.content}</p>
          </motion.div>

          {/* Quick actions (Floating beside the bubble on hover) */}
          <div className={cn(
            "absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 z-10",
            isOwnMessage ? "-left-16 md:-left-20" : "-right-16 md:-right-20"
          )}>
            {/* Reaction Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="secondary" 
                  size="icon"
                  className="h-7 w-7 md:h-8 md:w-8 p-0 rounded-full shadow-md hover:bg-muted"
                >
                  <Smile className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="p-1">
                <div className="flex space-x-0.5">
                  {QUICK_REACTIONS.map((emoji) => (
                    <Button
                      key={emoji}
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-lg p-0"
                      onClick={() => onReaction(message.id, emoji)}
                    >
                      {emoji}
                    </Button>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Reply Button */}
            <Button
              variant="secondary"
              size="icon"
              className="h-7 w-7 md:h-8 md:w-8 p-0 rounded-full shadow-md hover:bg-muted"
              onClick={() => onReply(message.id)}
            >
              <Reply className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>

          {/* Reactions Display (Below Bubble) */}
          {hasReactions && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                "flex flex-wrap gap-1 mt-1",
                isOwnMessage && "justify-end"
              )}
            >
              {/* Note: Map over grouped reactions if your reaction object is flat. 
                  Assuming your `message.reactions` is already grouped: [{ emoji: '🔥', count: 2, users: [...] }] */}
              {message.reactions.map((reaction, index) => (
                <motion.button
                  key={`${reaction.emoji}-${index}`}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => onReaction(message.id, reaction.emoji)}
                  className={cn(
                    "flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs border transition-colors shadow-sm",
                    reaction.users.some((u) => u.id === currentUserId)
                      ? "bg-primary/10 border-primary text-primary font-semibold"
                      : "bg-muted hover:bg-muted-foreground/10 text-foreground"
                  )}
                >
                  <span>{reaction.emoji}</span>
                  <span>{reaction.count}</span>
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}