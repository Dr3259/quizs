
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
                  欢迎参加父母合格证考试！
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl">
                  通过一系列深度考题，科学评估您是否具备成为合格父母的各项素质与认知。
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/80 shadow-md transition-transform hover:scale-105">
                  <Link href="/quiz/take">
                    开始考试
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                {/* Signup button is now hidden */}
              </div>
            </div>
            <Image
              src="https://placehold.co/600x400.png"
              data-ai-hint="家庭教育 亲子互动"
              width="600"
              height="400"
              alt="主图 - 父母与孩子"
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
                考试特色
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary-foreground/90">
                为何参加父母合格证考试？
              </h2>
              <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                我们的平台旨在为您提供一个深入思考、科学评估为人父母准备度的工具。
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Brain className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">深度思考题</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                围绕育儿观念、情绪管理、家庭责任等关键主题设计，引发深入思考。
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
               <div className="flex items-center gap-2">
                <HeartHandshake className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">综合能力评估</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                考察您在沟通、耐心、应变及爱的能力等多方面素质。
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Baby className="h-8 w-8 text-primary" />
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
