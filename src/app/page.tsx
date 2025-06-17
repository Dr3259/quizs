
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, HeartHandshake, Baby } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <section className="w-full py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary/10 to-background/50 rounded-xl shadow-lg">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_450px] lg:gap-16 xl:grid-cols-[1fr_550px]">
            <div className="flex flex-col justify-center space-y-7 text-left">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl/none font-headline text-foreground">
                  欢迎参加父母合格证考试！
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl">
                  通过一系列深度考题，科学评估您是否具备成为合格父母的各项素质与认知。
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row">
                <Button 
                  size="lg" 
                  asChild 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-transform hover:scale-105 px-8 py-3.5"
                >
                  <Link href="/quiz/take">
                    开始考试
                    <ArrowRight className="ml-2.5 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x450.png" 
              data-ai-hint="thoughtful journey"
              width="600"
              height="450"
              alt="主图 - 父母与孩子"
              className="mx-auto aspect-[4/3] overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-lg border border-border/50"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-6 text-center">
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-muted/70 px-4 py-2 text-sm text-muted-foreground shadow-sm">
                考试特色
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline text-foreground/90">
                为何参加父母合格证考试？
              </h2>
              <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                我们的平台旨在为您提供一个深入思考、科学评估为人父母准备度的工具。
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-10 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-16">
            <div className="grid gap-4 p-8 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow border border-border/50">
              <div className="flex items-center gap-4">
                <Brain className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">深度思考题</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                围绕育儿观念、情绪管理、家庭责任等关键主题设计，引发深入思考。
              </p>
            </div>
            <div className="grid gap-4 p-8 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow border border-border/50">
               <div className="flex items-center gap-4">
                <HeartHandshake className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">综合能力评估</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                考察您在沟通、耐心、应变及爱的能力等多方面素质。
              </p>
            </div>
            <div className="grid gap-4 p-8 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow border border-border/50">
              <div className="flex items-center gap-4">
                <Baby className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">育儿成熟度考量</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                反思您对养育子女的期望、挑战和所需具备的各项心智准备。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
