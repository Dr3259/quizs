"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Award, FileQuestion, RotateCcw, Home, Loader2, Info } from "lucide-react"; // Changed icons
import SocialShareButtons from "./SocialShareButtons";
import { Separator } from "@/components/ui/separator";

export default function QuizResultsDisplay() {
  const { quiz, userAnswers, score, resetQuiz, quizTitle, startQuiz, maxPossibleScore } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!quiz || score === null) {
      startQuiz(); 
      setTimeout(() => {
          if (!quiz || score === null) {
             router.replace("/"); 
          }
      }, 100);
    }
  }, [quiz, score, router, startQuiz]);

  if (!quiz || score === null || !quizTitle || maxPossibleScore === 0) { // Check maxPossibleScore too
    return (
         <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center p-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">正在加载考试结果...</p>
      </div>
    );
  }

  const totalQuestions = quiz.length;
  // Calculate percentage based on actual score and max possible score
  const percentageScore = maxPossibleScore > 0 ? Math.round((score / maxPossibleScore) * 100) : 0;
  
  let feedbackMessage = "";
  if (percentageScore >= 85) feedbackMessage = "非常出色！您已具备成为优秀父母的卓越潜质。";
  else if (percentageScore >= 70) feedbackMessage = "表现优异！您在为人父母方面展现了许多积极素质。";
  else if (percentageScore >= 50) feedbackMessage = "做得不错。您已具备基本认知，继续努力将成为更合格的父母。";
  else if (percentageScore >= 30) feedbackMessage = "这是一个反思的起点，在成为合格父母的路上仍有提升空间。";
  else feedbackMessage = "成为合格父母需要充分准备，建议您投入更多时间学习和思考相关议题。";
  
  const handlePlayAgain = () => {
    resetQuiz(); 
    router.push("/quiz/take");
  };
  
  const handleGoHome = () => {
    resetQuiz(); 
    router.push("/");
  };

  return (
    <div className="container mx-auto max-w-3xl py-8 space-y-8">
      <Card className="shadow-xl bg-card text-center overflow-hidden">
        <CardHeader className="bg-primary/10 pb-8">
          <CardTitle className="text-4xl font-bold font-headline text-primary flex items-center justify-center">
            <Award className="mr-3 h-10 w-10" /> 考试结果
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-1">
            {quizTitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 -mt-10">
            <div className="mx-auto bg-background p-4 rounded-full shadow-lg inline-block border-4 border-primary">
                 <p className="text-5xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">分</span></p>
            </div>
            <p className="text-2xl font-semibold mt-4 text-foreground/90">您的总得分 (满分 {maxPossibleScore} 分)</p>
            <p className="text-xl text-accent-foreground/80 mt-2">{feedbackMessage}</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-card-foreground flex items-center">
            <FileQuestion className="mr-2 h-6 w-6 text-primary" />
            答题回顾与解析
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {quiz.map((q, index) => {
              const userAnswerText = userAnswers[index];
              const userAnswerOption = q.answers.find(ans => ans.text === userAnswerText);
              const userPoints = userAnswerOption ? userAnswerOption.points : 0;

              return (
                <AccordionItem value={`item-${index}`} key={index} className="border-b-muted/50">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-start w-full"> {/* Changed to items-start for better alignment */}
                      <Info className="h-5 w-5 text-primary mr-3 shrink-0 mt-1" />
                      <span className="flex-grow font-medium text-card-foreground">问题 {index + 1}: {q.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4 px-2 space-y-3 bg-muted/20 rounded-b-md">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">您的选择:</p>
                      <p className="text-sm text-primary-foreground/90">{userAnswerText || "未作答"} (得分: {userPoints})</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">深入思考 / 解析:</p>
                      <div className="mt-1 p-3 bg-accent/30 border border-accent rounded-md">
                        <p className="text-sm text-accent-foreground/90">{q.explanation}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
      
      <SocialShareButtons score={score} quizTopic={quizTitle} maxScore={maxPossibleScore} />

      <Separator className="my-8" />

      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
        <Button size="lg" onClick={handlePlayAgain} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
          <RotateCcw className="mr-2 h-5 w-5" /> 再考一次
        </Button>
        <Button size="lg" variant="outline" onClick={handleGoHome} className="border-primary text-primary hover:bg-primary/10 shadow-md">
          <Home className="mr-2 h-5 w-5" /> 返回首页
        </Button>
      </div>
    </div>
  );
}
