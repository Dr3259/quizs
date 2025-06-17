"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Award, FileQuestion, RotateCcw, Home, Loader2, Info, CheckCircle, AlertTriangle, XCircle } from "lucide-react"; 
// import SocialShareButtons from "./SocialShareButtons"; // Hidden for now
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

  if (!quiz || score === null || !quizTitle || maxPossibleScore === 0) {
    return (
         <div className="flex flex-col items-center justify-center h-[calc(100vh-250px)] text-center p-8">
            <Loader2 className="h-16 w-16 animate-spin text-primary mb-6" />
            <p className="text-lg text-muted-foreground">正在加载考试结果...</p>
      </div>
    );
  }

  const totalQuestions = quiz.length;
  const percentageScore = maxPossibleScore > 0 ? Math.round((score / maxPossibleScore) * 100) : 0;
  
  let feedbackMessage = "";
  let FeedbackIcon = Info;
  let scoreColor = "text-primary";

  if (percentageScore >= 85) {
    feedbackMessage = "非常出色！您已具备成为优秀父母的卓越潜质。";
    FeedbackIcon = Award;
    scoreColor = "text-green-500";
  } else if (percentageScore >= 70) {
    feedbackMessage = "表现优异！您在为人父母方面展现了许多积极素质。";
    FeedbackIcon = CheckCircle;
    scoreColor = "text-sky-500";
  } else if (percentageScore >= 50) {
    feedbackMessage = "做得不错。您已具备基本认知，继续努力将成为更合格的父母。";
    FeedbackIcon = Info;
    scoreColor = "text-yellow-500";
  } else if (percentageScore >= 30) {
    feedbackMessage = "这是一个反思的起点，在成为合格父母的路上仍有提升空间。";
    FeedbackIcon = AlertTriangle;
    scoreColor = "text-orange-500";
  } else {
    feedbackMessage = "成为合格父母需要充分准备，建议您投入更多时间学习和思考相关议题。";
    FeedbackIcon = XCircle;
    scoreColor = "text-red-500";
  }
  
  const handlePlayAgain = () => {
    resetQuiz(); 
    router.push("/quiz/take");
  };
  
  const handleGoHome = () => {
    resetQuiz(); 
    router.push("/");
  };

  return (
    <div className="container mx-auto max-w-3xl py-10 md:py-12 space-y-10">
      <Card className="shadow-xl bg-card text-center overflow-hidden">
        <CardHeader className="bg-primary/10 pt-8 pb-10">
          <div className="flex items-center justify-center mb-4">
            <FeedbackIcon className={`mr-3 h-12 w-12 ${scoreColor}`} />
            <CardTitle className="text-4xl md:text-5xl font-bold font-headline text-foreground">
              考试结果
            </CardTitle>
          </div>
          <CardDescription className="text-lg text-muted-foreground mt-1">
            {quizTitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8 -mt-12">
            <div className={`mx-auto bg-background p-3 rounded-full shadow-lg inline-block border-4 ${score === maxPossibleScore ? 'border-green-400' : 'border-primary'}`}>
                 <p className={`text-6xl font-bold ${scoreColor}`}>{score}<span className="text-2xl text-muted-foreground">分</span></p>
            </div>
            <p className="text-2xl font-semibold mt-5 text-foreground/90">您的总得分 (满分 {maxPossibleScore} 分)</p>
            <p className="text-xl text-foreground/80 mt-3 max-w-xl mx-auto">{feedbackMessage}</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg bg-card">
        <CardHeader className="p-6 md:p-8">
          <CardTitle className="text-2xl md:text-3xl font-headline text-card-foreground flex items-center">
            <FileQuestion className="mr-3 h-7 w-7 text-primary" />
            答题回顾与解析
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 md:p-8 pt-0">
          <Accordion type="single" collapsible className="w-full">
            {quiz.map((q, index) => {
              const userAnswerText = userAnswers[index];
              const userAnswerOption = q.answers.find(ans => ans.text === userAnswerText);
              const userPoints = userAnswerOption ? userAnswerOption.points : 0;

              return (
                <AccordionItem value={`item-${index}`} key={index} className="border-b-border/70 last:border-b-0">
                  <AccordionTrigger className="text-left hover:no-underline py-5 text-base md:text-lg">
                    <div className="flex items-start w-full gap-3">
                      <span className={`h-6 w-6 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 mt-1 ${userPoints > 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        {index + 1}
                      </span>
                      <span className="flex-grow font-medium text-card-foreground">{q.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-6 px-2 space-y-4 bg-muted/30 rounded-b-md">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">您的选择:</p>
                      <p className="text-base text-foreground/90">{userAnswerText || "未作答"} <span className="text-sm text-primary font-medium">(得分: {userPoints})</span></p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">深入思考 / 解析:</p>
                      <div className="mt-1 p-4 bg-background/70 border border-border rounded-md shadow-sm">
                        <p className="text-sm text-foreground/80 leading-relaxed">{q.explanation}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
      
      {/* <SocialShareButtons score={score} quizTopic={quizTitle} maxScore={maxPossibleScore} /> */}

      <Separator className="my-10" />

      <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 mt-8">
        <Button size="lg" onClick={handlePlayAgain} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg text-base py-3 px-8">
          <RotateCcw className="mr-2 h-5 w-5" /> 再考一次
        </Button>
        <Button size="lg" variant="outline" onClick={handleGoHome} className="border-primary text-primary hover:bg-primary/10 shadow-md text-base py-3 px-8">
          <Home className="mr-2 h-5 w-5" /> 返回首页
        </Button>
      </div>
    </div>
  );
}
