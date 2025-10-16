"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useSocket } from "@/hooks/useSocket";
import { toast } from "sonner";
import { UsernameDialog } from "@/components/chat/UsernameDialog";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { MessageArea } from "@/components/chat/MessageArea";
import { ChatComposer } from "@/components/chat/ChatComposer";
import { ChatLoading } from "@/components/chat/ChatLoading";

// Utility function to generate a simple UUID (since we can't import uuidv4 here)
const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

const USER_ID_KEY = 'groupchat_user_id';
const USERNAME_KEY = 'groupchat_username';

export function ChatRoom({ roomId }) {
  const [username, setUsername] = useState("");
  // New state for the persistent user ID
  const [userId, setUserId] = useState(""); 
  
  const [isLoadingStorage, setIsLoadingStorage] = useState(true); 
  const [hasJoined, setHasJoined] = useState(false);
  const [message, setMessage] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [isTypingLocal, setIsTypingLocal] = useState(false); 

  const router = useRouter();
  const typingTimeoutRef = useRef(null);

  const scrollAreaRef = useRef(null);

  const {
    isConnected,
    currentUser,
    currentRoom,
    messages,
    users,
    typingUsers,
    joinRoom,
    leaveRoom,
    sendMessage,
    addReaction,
    startTyping,
    stopTyping,
  } = useSocket();

  // --- Logic Functions ---

  const handleJoin = (usernameValue) => {
    if (!usernameValue.trim()) {
      toast.error("Please enter a username");
      return;
    }
    
    // 1. Save username
    localStorage.setItem(USERNAME_KEY, usernameValue.trim());

    // 2. Join room with persistent user ID
    setUsername(usernameValue);
    // Passing the managed userId state to joinRoom
    joinRoom(roomId, usernameValue, userId); 
    setHasJoined(true);
  };

  const handleLeave = () => {
    leaveRoom();
    router.push("/");
  };

  const getRepliedMessage = useCallback((replyToId) => {
    return messages.find((m) => m.id === replyToId);
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    sendMessage(message.trim(), replyTo || undefined);
    setMessage("");
    setReplyTo(null);
    stopTyping();
    setIsTypingLocal(false);
  };

  const handleTyping = (value) => {
    setMessage(value);

    if (!isTypingLocal && value.trim()) {
      startTyping();
      setIsTypingLocal(true);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      stopTyping();
      setIsTypingLocal(false);
    }, 1500); 
  };

  // --- Initialization Effect: Load/Generate User ID and Auto-Join ---
  useEffect(() => {
    let persistentId = localStorage.getItem(USER_ID_KEY);
    let savedUsername = localStorage.getItem(USERNAME_KEY);
    
    // 1. Generate ID if not found
    if (!persistentId) {
      persistentId = generateUUID();
      localStorage.setItem(USER_ID_KEY, persistentId);
    }

    setUserId(persistentId);

    if (savedUsername && persistentId) {
      setUsername(savedUsername);
      joinRoom(roomId, savedUsername, persistentId); 
      setHasJoined(true);
      setIsLoadingStorage(false); 
    } else {
      setIsLoadingStorage(false);
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [roomId]); 
  
  if (isLoadingStorage) {
      return <ChatLoading isConnected={false} message="Initializing session..." />;
  }

  if (!hasJoined) {
    return <UsernameDialog onJoin={handleJoin} />;
  }

  if (!isConnected || !currentRoom) {
    return <ChatLoading isConnected={isConnected} message="Connecting..." />;
  }

  // --- Main Render ---
  return (
    <div className="h-screen flex flex-col bg-background">
      <ChatHeader
        roomName={currentRoom.name}
        usersCount={users.length}
        roomCode={currentRoom.code}
        roomId={roomId}
        onLeave={handleLeave}
      />

      <MessageArea
        messages={messages}
        currentUserId={currentUser?.id || ""}
        typingUsers={typingUsers}
        onReaction={addReaction}
        onReply={setReplyTo}
        getRepliedMessage={getRepliedMessage}
        scrollAreaRef={scrollAreaRef}
      />

      <ChatComposer
        message={message}
        setMessage={handleTyping}
        onSend={handleSendMessage}
        replyToId={replyTo}
        onCancelReply={() => setReplyTo(null)}
        repliedMessage={replyTo ? getRepliedMessage(replyTo) : undefined}
      />
    </div>
  );
}
