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
            创建您的育儿问答
          </CardTitle>
          <CardDescription className="text-muted-foreground text-lg mt-2">
            告诉我们的 AI 您想了解什么，我们将为您量身定制个性化的问答！
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuizGeneratorForm />
        </CardContent>
      </Card>
    </div>
  );
}
