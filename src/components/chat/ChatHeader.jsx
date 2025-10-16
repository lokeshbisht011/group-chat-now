import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { ArrowLeft, Users, Copy, Share2, LogOut, MoveVertical } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from 'sonner'
import { generateShareableLink } from '@/lib/utils'
import { RoomSettings } from './RoomSettings'

export function ChatHeader({ roomName, usersCount, roomCode, roomId, onLeave, currentUsername }) {
  
  const copyRoomCode = () => {
    // Note: We use the old, reliable document.execCommand('copy') as navigator.clipboard might be blocked in some iFrames
    const el = document.createElement('textarea');
    el.value = roomCode;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    toast.success('Room code copied! Share with friends.')
  }

  const shareRoom = () => {
    const link = generateShareableLink(roomId)
    // Use Web Share API if available
    if (navigator.share) {
        navigator.share({
            title: `Join ${roomName} on GroupChat Now!`,
            text: `Join my ephemeral chat room: ${roomName}`,
            url: link,
        }).catch(console.error);
    } else {
        // Fallback to clipboard
        const el = document.createElement('textarea');
        el.value = link;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        toast.success('Room link copied to clipboard!')
    }
  }

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-b bg-card shadow-lg sticky top-0 z-10"
    >
      <div className="flex items-center justify-between p-3 md:p-4">
        <div className="flex items-center space-x-3">
          {/* Back/Leave Button */}
          <Button variant="ghost" size="icon" onClick={onLeave} aria-label="Leave Room">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          {/* Room Info */}
          <div>
            <h1 className="font-bold text-xl truncate max-w-[200px] md:max-w-none">{roomName}</h1>
            <div className="flex items-center text-sm text-muted-foreground mt-0.5 space-x-2">
              {/* Display Current User's Name */}
              <span className="flex items-center font-medium text-primary">
                {currentUsername}
              </span>
              
              <span className="text-xs">|</span>
              
              <span className="flex items-center">
                <Users className="w-3 h-3 mr-1" />
                {usersCount} {usersCount !== 1 ? 'members' : 'member'}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-1">
          <ThemeToggle />
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="More Options">
                <MoveVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              
              {/* RENDER ROOM SETTINGS DROPDOWN (New Component) */}
              <RoomSettings />

              {/* Standard Actions */}
              <DropdownMenuItem onClick={shareRoom}>
                <Share2 className="w-4 h-4 mr-2" />
                Share Room Link
              </DropdownMenuItem>
              <DropdownMenuItem onClick={copyRoomCode}>
                <Copy className="w-4 h-4 mr-2" />
                Copy Room Code (#{roomCode})
              </DropdownMenuItem>
              <DropdownMenuSeparator />

              {/* Leave Room */}
              <DropdownMenuItem onClick={onLeave} className="text-destructive font-semibold">
                <LogOut className="w-4 h-4 mr-2" />
                Leave Room
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  )
}
