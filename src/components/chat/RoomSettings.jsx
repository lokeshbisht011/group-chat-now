import { useState } from 'react';
import { DropdownMenuLabel, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Settings, Calendar, Lock } from 'lucide-react';

export function RoomSettings() {
  const [isSignInRequired, setIsSignInRequired] = useState(false);
  const [roomExpires, setRoomExpires] = useState("24 hours from now (10:00 AM)");

  return (
    <>
      {/* Settings Group Title */}
      <DropdownMenuLabel className="flex items-center text-primary font-bold">
        <Settings className="w-4 h-4 mr-2" />
        Room Settings
      </DropdownMenuLabel>
      <DropdownMenuSeparator />

      {/* Setting 1: Room Expires */}
      <DropdownMenuItem className="flex flex-col items-start h-auto py-2">
        <div className="flex items-center text-sm font-medium">
          <Calendar className="w-4 h-4 mr-2" /> Room Expires
        </div>
        <p className="text-xs text-muted-foreground ml-6 mt-1">{roomExpires}</p>
        {/* Note: In a real app, clicking this would open a calendar picker/duration modal */}
      </DropdownMenuItem>
      
      {/* Setting 2: Requires Sign In (Mock Toggle) */}
      <DropdownMenuItem 
        // Mock handler for demonstration
        onClick={(e) => {
            e.preventDefault(); 
            setIsSignInRequired(!isSignInRequired)
        }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center">
          <Lock className="w-4 h-4 mr-2" /> 
          Requires Sign In
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isSignInRequired ? 'bg-green-500/20 text-green-600' : 'bg-red-500/20 text-red-600'}`}>
          {isSignInRequired ? 'ON' : 'OFF'}
        </span>
      </DropdownMenuItem>

      <DropdownMenuSeparator />
    </>
  );
}
