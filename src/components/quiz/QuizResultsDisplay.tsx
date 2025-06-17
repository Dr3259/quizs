"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Info, FileQuestion, RotateCcw, Home } from "lucide-react";
import SocialShareButtons from "./SocialShareButtons";
import { Separator } from "@/components/ui/separator";

export default function QuizResultsDisplay() {
  const { quiz, userAnswers, score, resetQuiz, quizSettings } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!quiz || score === null || !quizSettings) {
      router.replace("/generate-quiz");
    }
  }, [quiz, score, router, quizSettings]);

  if (!quiz || score === null || !quizSettings) {
    return (
         <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">未找到结果</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="mb-4">
                    评测结果不可用。请先完成一个评测。
                    </CardDescription>
                    <Button onClick={() => router.push('/generate-quiz')}>
                    创建评测
                    </Button>
                </CardContent>
            </Card>
      </div>
    );
  }

  const percentageScore = Math.round((score / quiz.length) * 100);
  let feedbackMessage = "";
  if (percentageScore >= 80) feedbackMessage = "非常棒！您对这些问题有深刻的理解。";
  else if (percentageScore >= 60) feedbackMessage = "做得不错！有很多成熟的思考。";
  else if (percentageScore >= 40) feedbackMessage = "有一些思考，但还有提升空间。";
  else feedbackMessage = "这是一个很好的起点，继续探索和学习吧！";
  
  // For this type of quiz, "correctAnswer" is more of an explanation or ideal perspective.
  // The "score" can represent alignment with these perspectives.

  const handlePlayAgain = () => {
    resetQuiz();
    router.push("/generate-quiz");
  };
  
  const handleGoHome = () => {
    resetQuiz();
    router.push("/");
  };

  return (
    <div className="container mx-auto max-w-3xl py-8 space-y-8">
      <Card className="shadow-xl bg-card text-center overflow-hidden">
        <CardHeader className="bg-primary/10 pb-8">
          <CardTitle className="text-4xl font-bold font-headline text-primary">评测结果</CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-1">
            主题: {quizSettings.topic} (人生阶段: {quizSettings.ageRange})
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 -mt-10">
            <div className="mx-auto bg-background p-6 rounded-full shadow-lg inline-block border-4 border-primary">
                 <p className="text-5xl font-bold text-primary">{percentageScore}%</p>
            </div>
            <p className="text-2xl font-semibold mt-4 text-foreground/90">您的观点与参考方向的契合度</p>
            <p className="text-xl text-accent-foreground/80 mt-2">{feedbackMessage}</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-card-foreground flex items-center">
            <FileQuestion className="mr-2 h-6 w-6 text-primary" />
            问答回顾与解析
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {quiz.map((q, index) => {
              const userAnswer = userAnswers[index];
              // In this new context, there isn't a single "correct" answer in the traditional sense.
              // We'll display the user's choice and the "correctAnswer" which now serves as a detailed explanation or ideal perspective.
              const isUserChoice = (answer: string) => userAnswer === answer;

              return (
                <AccordionItem value={`item-${index}`} key={index} className="border-b-muted/50">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center w-full">
                      <Info className="h-5 w-5 text-blue-500 mr-3 shrink-0" />
                      <span className="flex-grow font-medium text-card-foreground">问题 {index + 1}: {q.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4 px-2 space-y-3 bg-muted/20 rounded-b-md">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">您的选择:</p>
                      <p className="text-sm text-primary-foreground/90">{userAnswer || "未作答"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">参考解析 / 推荐观点:</p>
                      {/* Display all "answers" and highlight the one that was the "correctAnswer" which is now an explanation */}
                      {q.answers.map((ans, ansIdx) => (
                         <div key={ansIdx} className={`p-2 my-1 rounded-md ${isUserChoice(ans) ? 'bg-primary/20 ring-1 ring-primary' : ''}`}>
                            <p className="text-sm text-card-foreground">{ans}</p>
                         </div>
                      ))}
                      <div className="mt-2 p-2 bg-green-100/50 border border-green-300 rounded-md">
                        <p className="text-sm text-green-700 font-medium">深入思考:</p>
                        <p className="text-sm text-green-600">{q.correctAnswer}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
      
      <SocialShareButtons score={percentageScore} totalQuestions={100} quizTopic={quizSettings.topic} />

      <Separator className="my-8" />

      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
        <Button size="lg" onClick={handlePlayAgain} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
          <RotateCcw className="mr-2 h-5 w-5" /> 再测一次
        </Button>
        <Button size="lg" variant="outline" onClick={handleGoHome} className="border-primary text-primary hover:bg-primary/10 shadow-md">
          <Home className="mr-2 h-5 w-5" /> 返回首页
        </Button>
      </div>
    </div>
  );
}
