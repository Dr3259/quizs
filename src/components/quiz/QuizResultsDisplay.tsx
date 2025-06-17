"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Award, FileQuestion, RotateCcw, Home, Loader2, Info, CheckCircle, AlertTriangle, XCircle, Star, ShieldCheck, TrendingUp, BookOpen, ThumbsUp } from "lucide-react"; 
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
  let FeedbackIcon = Star; // Default elegant icon
  let scoreColor = "text-primary";
  let cardBorderColor = "border-primary/50";

  if (percentageScore >= 90) {
    feedbackMessage = "非常卓越！您已展现出成为模范父母的深厚潜质与智慧。";
    FeedbackIcon = Award; // Gold standard
    scoreColor = "text-yellow-500"; // Elegant gold
    cardBorderColor = "border-yellow-400";
  } else if (percentageScore >= 75) {
    feedbackMessage = "表现优异！您在为人父母的认知和准备上非常出色。";
    FeedbackIcon = ShieldCheck; // Confident and prepared
    scoreColor = "text-green-500";
    cardBorderColor = "border-green-400";
  } else if (percentageScore >= 60) {
    feedbackMessage = "做得很好！您具备了合格父母的许多重要特质，前景光明。";
    FeedbackIcon = ThumbsUp; // Positive affirmation
    scoreColor = "text-sky-500";
    cardBorderColor = "border-sky-400";
  } else if (percentageScore >= 40) {
    feedbackMessage = "这是一个很好的起点。在成为更成熟父母的路上，您还有成长的空间，请继续学习与反思。";
    FeedbackIcon = TrendingUp; // Path to improvement
    scoreColor = "text-orange-500";
    cardBorderColor = "border-orange-400";
  } else {
    feedbackMessage = "成为合格父母是一段需要持续学习和精心准备的旅程。建议您投入更多时间思考相关议题，并积极提升。";
    FeedbackIcon = BookOpen; // Emphasis on learning
    scoreColor = "text-red-500"; // Clear call for attention
    cardBorderColor = "border-red-400";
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
      <Card className={`shadow-xl bg-card text-center overflow-hidden border-2 ${cardBorderColor} transition-all duration-300`}>
        <CardHeader className="bg-muted/30 pt-8 pb-10">
          <div className="flex flex-col items-center justify-center mb-4">
            <FeedbackIcon className={`mb-3 h-16 w-16 ${scoreColor}`} />
            <CardTitle className="text-4xl md:text-5xl font-bold font-headline text-foreground">
              考试结果
            </CardTitle>
          </div>
          <CardDescription className="text-lg text-muted-foreground mt-1 px-4">
            {quizTitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8 -mt-8">
            <div className={`mx-auto bg-background p-4 rounded-full shadow-lg inline-block border-4 ${cardBorderColor}`}>
                 <p className={`text-6xl font-bold ${scoreColor}`}>{score}<span className="text-2xl text-muted-foreground/80">分</span></p>
            </div>
            <p className="text-2xl font-semibold mt-6 text-foreground/90">您的总得分 (满分 {maxPossibleScore} 分)</p>
            <p className="text-lg md:text-xl text-foreground/80 mt-4 max-w-xl mx-auto leading-relaxed">{feedbackMessage}</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg bg-card border border-border/50">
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
                <AccordionItem value={`item-${index}`} key={index} className="border-b-border/50 last:border-b-0">
                  <AccordionTrigger className="text-left hover:no-underline py-5 text-base md:text-lg data-[state=open]:text-primary">
                    <div className="flex items-start w-full gap-3">
                      <span className={`h-7 w-7 rounded-md flex items-center justify-center text-sm font-semibold shrink-0 mt-0.5 ${userPoints >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        {index + 1}
                      </span>
                      <span className="flex-grow font-medium text-card-foreground">{q.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-6 px-2 space-y-4 bg-muted/20 rounded-b-md">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1.5">您的选择:</p>
                      <p className="text-base text-foreground/90">{userAnswerText || "未作答"} <span className={`text-sm ${userPoints >=3 ? 'text-primary' : 'text-muted-foreground'} font-medium`}>(得分: {userPoints})</span></p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1.5">深入思考 / 解析:</p>
                      <div className="mt-1 p-4 bg-background/80 border border-border/70 rounded-md shadow-sm">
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

      <Separator className="my-10 bg-border/70" />

      <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 mt-8">
        <Button size="lg" onClick={handlePlayAgain} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg text-base py-3.5 px-10">
          <RotateCcw className="mr-2.5 h-5 w-5" /> 再考一次
        </Button>
        <Button size="lg" variant="outline" onClick={handleGoHome} className="border-primary/80 text-primary hover:bg-primary/10 shadow-md text-base py-3.5 px-10">
          <Home className="mr-2.5 h-5 w-5" /> 返回首页
        </Button>
      </div>
    </div>
  );
}
