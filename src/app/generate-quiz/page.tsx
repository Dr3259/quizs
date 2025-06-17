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
            开启您的深度评测
          </CardTitle>
          <CardDescription className="text-muted-foreground text-lg mt-2">
            选择您想深入探索的主题和您的人生阶段，AI 将为您量身定制专属的思考问答。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuizGeneratorForm />
        </CardContent>
      </Card>
    </div>
  );
}
