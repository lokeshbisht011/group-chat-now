// src/app/HomePage.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { HeroSection } from "@/components/HeroSection";
import { ActionCard } from "@/components/ActionCard";
import { MessageSquare, Users } from "lucide-react";
import { FeatureCards } from "../FeatureCards";
import { Header } from "../Header";
import { Footer } from "../Footer";

// Assuming your API calls are already working as implemented in the original file

export function HomePage() {
  const [roomName, setRoomName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const router = useRouter();

  // --- LOGIC FUNCTIONS (Keep in the main component) ---

  const createRoom = async () => {
    if (!roomName.trim()) {
      toast.error("Please enter a room name");
      return;
    }

    setIsCreating(true);
    try {
      // NOTE: Replace with your actual API endpoint logic
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/rooms`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: roomName.trim() }),
        }
      );

      if (!response.ok) throw new Error("Failed to create room");

      const room = await response.json();
      toast.success(`Room "${room.name}" created!`);
      router.push(`/room/${room.id}`);
    } catch (error) {
      toast.error("Failed to create room");
      console.error("Error creating room:", error);
    } finally {
      setIsCreating(false);
    }
  };

  const joinRoom = async () => {
    if (!joinCode.trim()) {
      toast.error("Please enter a room code");
      return;
    }

    setIsJoining(true);
    try {
      // NOTE: Replace with your actual API endpoint logic
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/rooms/join-by-code`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: joinCode.trim().toUpperCase() }),
        }
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Room not found or expired");
        }
        throw new Error("Failed to join room");
      }

      const room = await response.json();
      toast.success(`Joining "${room.name}"`);
      router.push(`/room/${room.id}`);
    } catch (error) {
      toast.error(error.message || "Failed to join room");
    } finally {
      setIsJoining(false);
    }
  };

  // --- RENDERING (UI Structure) ---

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <HeroSection />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-10"
        >
          <ActionCard
            title="Create Group"
            icon={MessageSquare}
            placeholder="Enter room name..."
            buttonText={isCreating ? "Creating..." : "Create Room Now"}
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            onSubmit={createRoom}
            isLoading={isCreating}
            variant="default"
          />

          <ActionCard
            title="Join with Code"
            icon={Users}
            placeholder="Enter 6-digit room code..."
            buttonText={isJoining ? "Joining..." : "Join Room"}
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
            onSubmit={joinRoom}
            isLoading={isJoining}
            variant="outline"
          />
        </motion.div>

        <FeatureCards />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted-foreground">
            🔒 **Privacy First:** No data is stored permanently. All messages
            are ephemeral and auto-deleted.
          </p>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
