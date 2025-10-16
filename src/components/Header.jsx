// src/components/layout/AppHeader.tsx

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageSquare, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
// import { useSession, signIn, signOut } from 'next-auth/react'; // Import for actual auth

export function Header() {
  // const { data: session, status } = useSession(); // Uncomment for actual NextAuth logic
  const session = { user: { name: "User" } }; // Mock session for demonstration
  const status = "authenticated"; // Mock status

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-sm">
      <div className="container flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo and Brand */}
        <Link
          href="/"
          className="flex items-center space-x-2 transition-opacity hover:opacity-80"
        >
          <Zap className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            GroupChat Now
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center space-x-6 lg:flex">
          <Link
            href="/about"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
        </nav>

        {/* Actions (Login/Signup/User Menu) */}
        <div className="flex items-center space-x-3">
          <ThemeToggle />

          {status === "loading" ? (
            <div className="w-20 h-8 bg-muted rounded animate-pulse" />
          ) : session?.user ? (
            // User Menu (Dropdown for Logged In User)
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium hidden sm:inline">
                {session.user.name || "My Account"}
              </span>
              <Button
                variant="outline"
                size="sm"
                // onClick={() => signOut()} // Uncomment for NextAuth
              >
                Logout
              </Button>
            </div>
          ) : (
            // Login/Signup Buttons for Guest
            <>
              <Button
                variant="ghost"
                size="sm"
                // onClick={() => signIn()} // Uncomment for NextAuth login
              >
                Login
              </Button>
              <Button
                size="sm"
                // onClick={() => signIn()} // Uncomment for NextAuth signup
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
