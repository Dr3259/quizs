"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Home, LogIn, LogOut, UserCircle2, FilePlus2 } from "lucide-react";

export default function Header() {
  const { user, loading, signOut } = useAuth();

  return (
    <header className="bg-primary/80 text-primary-foreground shadow-md backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-headline hover:opacity-80 transition-opacity">
          ParentPro Quiz
        </Link>
        <nav className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
            <Link href="/">
              <Home className="mr-1 h-4 w-4" /> Home
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
            <Link href="/generate-quiz">
              <FilePlus2 className="mr-1 h-4 w-4" /> Create Quiz
            </Link>
          </Button>
          {loading ? (
            <div className="h-8 w-20 animate-pulse bg-primary-foreground/20 rounded-md"></div>
          ) : user ? (
            <>
              <span className="text-sm hidden sm:inline">Hi, {user.displayName || user.email?.split('@')[0]}</span>
              <Button variant="ghost" size="icon" onClick={signOut} title="Sign Out" className="text-primary-foreground hover:bg-primary-foreground/10">
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/login">
                  <LogIn className="mr-1 h-4 w-4" /> Login
                </Link>
              </Button>
              <Button variant="secondary" size="sm" asChild className="bg-accent text-accent-foreground hover:bg-accent/80">
                <Link href="/signup">
                  <UserCircle2 className="mr-1 h-4 w-4" /> Sign Up
                </Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
