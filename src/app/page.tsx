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
                  Welcome to ParentPro Quiz!
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl">
                  Test your parenting knowledge, learn new strategies, and become an even better parent with our AI-powered quizzes.
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/80 shadow-md transition-transform hover:scale-105">
                  <Link href="/generate-quiz">
                    Create Your First Quiz
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-primary text-primary hover:bg-primary/10 shadow-md transition-transform hover:scale-105">
                  <Link href="/signup">
                    Join ParentPro
                    <Users className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x400.png"
              data-ai-hint="happy family learning"
              width="600"
              height="400"
              alt="Hero"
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
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary-foreground/90">
                Why Choose ParentPro Quiz?
              </h2>
              <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform is designed to provide a fun and engaging way for parents to learn and grow.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16 mt-12">
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Brain className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">AI Quiz Generator</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Generate personalized quizzes on various parenting topics and age ranges.
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
               <div className="flex items-center gap-2">
                <Award className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">Track Your Progress</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                See how you score and improve over time. (Full progress tracking coming soon!)
              </p>
            </div>
            <div className="grid gap-2 p-6 rounded-lg bg-card shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold font-headline text-card-foreground">Secure Accounts</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Create your account to save your journey and preferences.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
