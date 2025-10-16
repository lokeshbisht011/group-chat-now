import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "GroupChat Now - Ephemeral Group Chat",
  description:
    "Create and join ephemeral group chats that disappear after you leave. Perfect for temporary conversations and quick collaboration.",
  keywords: ["chat", "group chat", "ephemeral", "temporary", "messaging"],
  authors: [{ name: "GroupChat Now" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
