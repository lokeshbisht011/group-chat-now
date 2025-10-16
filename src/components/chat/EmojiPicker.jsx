"use client"

import { motion } from 'framer-motion'

const EMOJI_CATEGORIES = {
  'Frequently Used': ['😀', '😂', '🥰', '😍', '😭', '😘', '👍', '👎', '❤️', '🔥'],
  'Smileys': ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳'],
  'Gestures': ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👏', '🙌', '👐', '🤲', '🤝', '🙏'],
  'Hearts': ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝'],
  'Objects': ['🔥', '⭐', '💯', '✨', '🎉', '🎊', '💥', '💫', '💦', '💨', '🕳️', '💬', '💭', '🗯️', '♨️', '💢', '💤'],
}

export function EmojiPicker({ onEmojiSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      className="bg-popover border rounded-lg shadow-lg p-3 w-80 max-h-64 overflow-y-auto chat-scrollbar"
    >
      <div className="space-y-3">
        {Object.entries(EMOJI_CATEGORIES).map(([category, emojis]) => (
          <div key={category}>
            <h4 className="text-xs font-semibold text-muted-foreground mb-2">
              {category}
            </h4>
            <div className="grid grid-cols-8 gap-1">
              {emojis.map((emoji) => (
                <motion.button
                  key={emoji}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onEmojiSelect(emoji)}
                  className="p-2 hover:bg-accent rounded-md transition-colors text-lg"
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}