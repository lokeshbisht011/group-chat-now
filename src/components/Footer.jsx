import Link from 'next/link';
import { Zap } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card mt-12">
      <div className="container max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
          
          {/* Brand/Logo Column */}
          <div className="col-span-2 flex flex-col space-y-3">
            <Link href="/" className="flex items-center space-x-2">
              <Zap className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold tracking-tight text-foreground">
                GroupChat Now
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Instant, ephemeral group chats. Connect **now**, disappear later.
            </p>
          </div>

          {/* Product Links */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Product</h3>
            <Link href="/features" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Start Chat
            </Link>
          </div>

          {/* Company Links */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Contact
            </Link>
            <Link href="/careers" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Careers
            </Link>
          </div>

          {/* Legal Links */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="/security" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Security
            </Link>
          </div>
        </div>

        {/* Bottom Bar / Copyright */}
        <div className="mt-10 pt-6 border-t border-border/50 text-center md:text-left">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} GroupChat Now. All rights reserved. | **Ephemeral by Design**
          </p>
        </div>
      </div>
    </footer>
  );
}