
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Home, LogOut, FileText } from "lucide-react"; // Removed UserCircle2, LogIn

export default function Header() {
  const { user, loading, signOut } = useAuth();

  return (
    <header className="bg-primary/80 text-primary-foreground shadow-md backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-headline hover:opacity-80 transition-opacity">
          父母合格证考试
        </Link>
        <nav className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
            <Link href="/">
              <Home className="mr-1 h-4 w-4" /> 首页
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
            <Link href="/quiz/take">
              <FileText className="mr-1 h-4 w-4" /> 开始考试
            </Link>
          </Button>
          {loading ? (
            <div className="h-8 w-20 animate-pulse bg-primary-foreground/20 rounded-md"></div>
          ) : user ? (
            <>
              <span className="text-sm hidden sm:inline">你好, {user.displayName || user.email?.split('@')[0]}</span>
              <Button variant="ghost" size="icon" onClick={signOut} title="退出登录" className="text-primary-foreground hover:bg-primary-foreground/10">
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
