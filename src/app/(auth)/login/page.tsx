import LoginForm from "@/components/auth/LoginForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-160px)] items-center justify-center py-12">
      <Card className="w-full max-w-md shadow-xl bg-card">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold font-headline text-primary-foreground/90">登录您的账户</CardTitle>
          <CardDescription className="text-muted-foreground">
            登录以查看您过往的“父母合格证考试”记录。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            还没有账户？{" "}
            <Button variant="link" asChild className="p-0 text-primary hover:text-primary/80">
              <Link href="/signup">
                注册
              </Link>
            </Button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
