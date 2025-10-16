"use client"

import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { toast } from 'sonner'

export function useSocket() {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [currentUserId, setCurrentUserId] = useState(null) // NEW STATE FOR USER ID
  const [currentRoom, setCurrentRoom] = useState(null)
  const [messages, setMessages] = useState([])
  const [users, setUsers] = useState([])
  const [typingUsers, setTypingUsers] = useState([])
  
  const socketRef = useRef(null)

  useEffect(() => {
    const socketInstance = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001')
    console.log(socketInstance)
    socketRef.current = socketInstance
    setSocket(socketInstance)

    socketInstance.on('connect', () => {
      setIsConnected(true)
      console.log('Connected to server')
    })

    socketInstance.on('disconnect', () => {
      setIsConnected(false)
      console.log('Disconnected from server')
    })

    socketInstance.on('room-joined', (data) => {
      setCurrentUser(data.user)
      setCurrentUserId(data.userId) // SET THE USER ID HERE
      setCurrentRoom(data.room)
      setMessages(data.messages.map(msg => ({
        ...msg,
        timestamp: new Date(msg.timestamp).toISOString(),
        expiresAt: new Date(msg.expiresAt).toISOString()
      })))
      setUsers(data.users)
      console.log('Joined room:', data.room.name)
    })

    socketInstance.on('user-joined', (data) => {
      setUsers(data.users)
      toast.success(`${data.user.username} joined the chat`)
    })

    socketInstance.on('user-left', (data) => {
      setUsers(data.users)
      const leftUser = users.find(u => u.id === data.userId)
      if (leftUser) {
        toast.info(`${leftUser.username} left the chat`)
      }
    })

    socketInstance.on('message', (message) => {
      setMessages(prev => [...prev, {
        ...message,
        timestamp: new Date(message.timestamp).toISOString(),
        expiresAt: new Date(message.expiresAt).toISOString()
      }])
    })

    socketInstance.on('reaction-updated', (data) => {
      setMessages(prev => prev.map(msg => 
        msg.id === data.messageId 
          ? { ...msg, reactions: data.reactions }
          : msg
      ))
    })

    socketInstance.on('typing-start', (data) => {
      setTypingUsers(prev => {
        const existing = prev.find(u => u.userId === data.userId)
        if (existing) return prev
        return [...prev, { userId: data.userId, username: data.username }]
      })
    })

    socketInstance.on('typing-stop', (data) => {
      setTypingUsers(prev => prev.filter(u => u.userId !== data.userId))
    })

    socketInstance.on('error', (data) => {
      toast.error(data.message)
    })

    return () => {
      socketInstance.disconnect()
    }
  }, [])

  const joinRoom = (roomId, username, userId) => {
    console.log("Joining room with username and userId: ", username, userId)
    
    const currentSocket = socketRef.current; 
    
    if (currentSocket) {
      console.log("Attempting to emit join-room...")
      currentSocket.emit('join-room', { roomId, username, userId })
    } else {
        console.warn("Socket not initialized yet. Skipping join-room.");
    }
  }

  const leaveRoom = () => {
    if (socket && currentRoom) {
      socket.emit('leave-room', { roomId: currentRoom.id })
      setCurrentRoom(null)
      setCurrentUser(null)
      setCurrentUserId(null) // RESET USER ID ON LEAVE
      setMessages([])
      setUsers([])
      setTypingUsers([])
    }
  }

  const sendMessage = (content, replyTo) => {
    if (socket && currentRoom) {
      socket.emit('message', { 
        roomId: currentRoom.id, 
        content, 
        replyTo 
      })
    }
  }

  const addReaction = (messageId, emoji) => {
    if (socket && currentRoom) {
      socket.emit('reaction', {
        roomId: currentRoom.id,
        messageId,
        emoji
      })
    }
  }

  const startTyping = () => {
    if (socket && currentRoom) {
      socket.emit('typing-start', { roomId: currentRoom.id })
    }
  }

  const stopTyping = () => {
    if (socket && currentRoom) {
      socket.emit('typing-stop', { roomId: currentRoom.id })
    }
  }

  return {
    socket,
    isConnected,
    currentUser,
    currentUserId,
    currentRoom,
    messages,
    users,
    typingUsers,
    joinRoom,
    leaveRoom,
    sendMessage,
    addReaction,
    startTyping,
    stopTyping
  }
}
