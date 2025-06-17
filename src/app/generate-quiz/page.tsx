import QuizGeneratorForm from "@/components/quiz/QuizGeneratorForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

export default function GenerateQuizPage() {
  return (
    <div className="container mx-auto max-w-2xl py-8">
      <Card className="shadow-xl bg-card">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline text-primary-foreground/90 flex items-center justify-center">
            <Lightbulb className="mr-3 h-10 w-10 text-primary" />
            Create Your Parenting Quiz
          </CardTitle>
          <CardDescription className="text-muted-foreground text-lg mt-2">
            Tell our AI what you'd like to learn about, and we'll craft a personalized quiz for you!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuizGeneratorForm />
        </CardContent>
      </Card>
    </div>
  );
}
