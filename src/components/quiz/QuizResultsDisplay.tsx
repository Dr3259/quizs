"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Info, FileQuestion, RotateCcw, Home, Loader2 } from "lucide-react";
import SocialShareButtons from "./SocialShareButtons";
import { Separator } from "@/components/ui/separator";

export default function QuizResultsDisplay() {
  const { quiz, userAnswers, score, resetQuiz, quizTitle, startQuiz } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    // If quiz data or score is missing, try to re-initialize or redirect.
    // This handles cases where user directly navigates to results page.
    if (!quiz || score === null) {
      startQuiz(); // Attempt to load the quiz
      // If still no quiz after attempt, or no score, redirect.
      // A small delay to allow context to potentially update.
      setTimeout(() => {
          if (!quiz || score === null) {
             router.replace("/"); // Redirect to home if quiz isn't properly loaded
          }
      }, 100);
    }
  }, [quiz, score, router, startQuiz]);

  if (!quiz || score === null || !quizTitle) {
    return (
         <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center p-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">正在加载评测结果...</p>
      </div>
    );
  }

  const totalQuestions = quiz.length;
  const percentageScore = Math.round((score / totalQuestions) * 100);
  
  let feedbackMessage = "";
  if (percentageScore >= 80) feedbackMessage = "非常棒！您对这些问题有深刻且成熟的理解。";
  else if (percentageScore >= 60) feedbackMessage = "做得不错！展现了许多成熟的思考。";
  else if (percentageScore >= 40) feedbackMessage = "有一些不错的思考，但仍有提升和深入探索的空间。";
  else feedbackMessage = "这是一个很好的反思起点，继续探索和学习，将有助于您更好地规划人生大事！";
  
  const handlePlayAgain = () => {
    resetQuiz(); // This calls startQuiz() in context now
    router.push("/quiz/take");
  };
  
  const handleGoHome = () => {
    resetQuiz(); // Reset quiz state before going home
    router.push("/");
  };

  return (
    <div className="container mx-auto max-w-3xl py-8 space-y-8">
      <Card className="shadow-xl bg-card text-center overflow-hidden">
        <CardHeader className="bg-primary/10 pb-8">
          <CardTitle className="text-4xl font-bold font-headline text-primary">评测结果</CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-1">
            {quizTitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 -mt-10">
            <div className="mx-auto bg-background p-4 rounded-full shadow-lg inline-block border-4 border-primary">
                 <p className="text-5xl font-bold text-primary">{percentageScore}%</p>
            </div>
            <p className="text-2xl font-semibold mt-4 text-foreground/90">您的得分 / 契合度</p>
            <p className="text-xl text-accent-foreground/80 mt-2">{feedbackMessage}</p>
             <p className="text-md text-muted-foreground mt-1">您答对了 {score} / {totalQuestions} 题。</p>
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
              const correctAnswerText = q.answers[q.correctAnswerIndex];
              const isCorrect = userAnswer === correctAnswerText;

              return (
                <AccordionItem value={`item-${index}`} key={index} className="border-b-muted/50">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center w-full">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mr-3 shrink-0" />
                      )}
                      <span className="flex-grow font-medium text-card-foreground">问题 {index + 1}: {q.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4 px-2 space-y-3 bg-muted/20 rounded-b-md">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">您的选择:</p>
                      <p className={`text-sm ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>{userAnswer || "未作答"}</p>
                    </div>
                    {!isCorrect && (
                       <div>
                        <p className="text-sm font-semibold text-muted-foreground">参考答案:</p>
                        <p className="text-sm text-primary-foreground/90">{correctAnswerText}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">深入思考 / 解析:</p>
                      <div className="mt-1 p-2 bg-green-100/50 border border-green-300 rounded-md">
                        <p className="text-sm text-green-600">{q.explanation}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
      
      <SocialShareButtons score={percentageScore} totalQuestions={100} quizTopic={quizTitle} />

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
