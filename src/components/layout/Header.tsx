
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Home, LogOut, FileText, Settings } from "lucide-react"; // Removed UserCircle2, LogIn

export default function Header() {
  const { user, loading, signOut } = useAuth();

  return (
    <header className="bg-background/80 text-foreground shadow-md backdrop-blur-md sticky top-0 z-50 border-b border-border/60">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-headline hover:opacity-80 transition-opacity text-primary">
          父母合格证考试
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" size="sm" asChild className="text-foreground hover:bg-accent/80 hover:text-accent-foreground">
            <Link href="/">
              <Home className="mr-1 h-4 w-4" /> <span className="hidden sm:inline">首页</span>
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="text-foreground hover:bg-accent/80 hover:text-accent-foreground">
            <Link href="/quiz/take">
              <FileText className="mr-1 h-4 w-4" /> <span className="hidden sm:inline">开始考试</span>
            </Link>
          </Button>
          {/* Settings icon as placeholder, actual functionality can be added later */}
          {/* <Button variant="ghost" size="icon" className="text-foreground hover:bg-accent/80 hover:text-accent-foreground">
            <Settings className="h-5 w-5" />
          </Button> */}
          {loading ? (
            <div className="h-8 w-20 animate-pulse bg-muted rounded-md"></div>
          ) : user ? (
            <>
              <span className="text-sm hidden md:inline text-muted-foreground">你好, {user.displayName || user.email?.split('@')[0]}</span>
              <Button variant="ghost" size="icon" onClick={signOut} title="退出登录" className="text-foreground hover:bg-destructive/80 hover:text-destructive-foreground">
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <>
              {/* Login and Signup buttons are now hidden */}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
