import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Users, Award } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-primary/30 to-background rounded-xl shadow-lg">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4 text-left">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary-foreground">
                  欢迎来到亲子专家问答！
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl">
                  通过我们由 AI 驱动的问答，测试您的育儿知识，学习新策略，成为更优秀的家长。
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/80 shadow-md transition-transform hover:scale-105">
                  <Link href="/generate-quiz">
                    创建您的第一个问答
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-primary text-primary hover:bg-primary/10 shadow-md transition-transform hover:scale-105">
                  <Link href="/signup">
                    加入亲子专家
                    <Users className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x400.png"
              data-ai-hint="快乐家庭 学习"
              width="600"
              height="400"
              alt="主图"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground">
                主要功能
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary-foreground/90">
                为什么选择亲子专家问答？
              </h2>
              <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                我们的平台旨在为家长提供一个有趣且引人入胜的学习和成长方式。
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Brain className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">AI 问答生成器</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                针对各种育儿主题和年龄段生成个性化问答。
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
               <div className="flex items-center gap-2">
                <Award className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">追踪您的进度</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                查看您的得分情况并见证您的进步。（完整进度追踪功能即将推出！）
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">安全账户</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                创建您的账户以保存您的学习旅程和偏好设置。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
