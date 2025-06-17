import SignupForm from "@/components/auth/SignupForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-160px)] items-center justify-center py-12">
      <Card className="w-full max-w-md shadow-xl bg-card">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold font-headline text-primary-foreground/90">创建您的账户</CardTitle>
          <CardDescription className="text-muted-foreground">
            创建一个账户，保存您的“父母合格证考试”记录并追踪进度。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SignupForm />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            已经有账户了？{" "}
            <Button variant="link" asChild className="p-0 text-primary hover:text-primary/80">
              <Link href="/login">
                登录
              </Link>
            </Button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
