import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Users, Award, HeartHandshake, Baby } from 'lucide-react';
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
                  欢迎来到人生大事评测！
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl">
                  通过我们由 AI 驱动的深度问答，助您审视对婚姻、生育及为人父母的准备度，规划幸福人生蓝图。
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/80 shadow-md transition-transform hover:scale-105">
                  <Link href="/generate-quiz">
                    开始您的第一次评测
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-primary text-primary hover:bg-primary/10 shadow-md transition-transform hover:scale-105">
                  <Link href="/signup">
                    注册加入
                    <Users className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x400.png"
              data-ai-hint="幸福情侣 未来规划"
              width="600"
              height="400"
              alt="主图 - 人生规划"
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
                核心功能
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary-foreground/90">
                为何选择人生大事评测？
              </h2>
              <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                我们的平台旨在为您提供一个深入思考、科学评估人生重要决定的工具。
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Brain className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">AI 智能问答</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                针对婚姻观念、育儿能力、家庭责任等主题生成个性化深度问答。
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
               <div className="flex items-center gap-2">
                <HeartHandshake className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">婚姻准备度评估</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                探索您对长期承诺、伴侣沟通和共同成长的看法。
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Baby className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">育儿成熟度考量</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                思考您对养育子女的期望、挑战和所需具备的各项素质。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
