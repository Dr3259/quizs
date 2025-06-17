
"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import QuizQuestionClient from "./QuizQuestionClient";
import { Progress } from "@/components/ui/progress";
import { Button } from "../ui/button";
import { RotateCcw, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export default function QuizDisplay() {
  const {
    quiz,
    currentQuestionIndex,
    userAnswers,
    answerQuestion,
    nextQuestion,
    previousQuestion, // Get previousQuestion function
    calculateScore,
    resetQuiz,
    quizTitle,
    startQuiz,
  } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!quiz) {
      startQuiz();
    }
  }, [quiz, startQuiz]);

  if (!quiz || !quizTitle) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-250px)] text-center p-8">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-6" />
        <p className="text-lg text-muted-foreground">正在加载考题...</p>
      </div>
    );
  }

  const currentQuestion = quiz[currentQuestionIndex];
  const totalQuestions = quiz.length;
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerSelect = (answer: string) => {
    answerQuestion(answer);
  };

  const handleSubmitAnswer = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      nextQuestion();
    } else {
      calculateScore();
      router.push("/quiz/results");
    }
  };

  const handlePreviousQuestion = () => {
    previousQuestion();
  };
  
  const handleReset = () => {
    resetQuiz();
  };

  return (
    <div className="container mx-auto max-w-3xl py-10 md:py-12 space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 rounded-lg bg-card shadow">
        <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground">{quizTitle}</h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset} className="text-destructive border-destructive/70 hover:bg-destructive/10 hover:text-destructive-foreground hover:bg-destructive">
          <RotateCcw className="mr-2 h-4 w-4" /> 重置考试
        </Button>
      </div>

      <div className="space-y-3 px-1">
        <Progress value={progressPercentage} aria-label={`考试进度: ${Math.round(progressPercentage)}%`} className="w-full h-3.5 [&>div]:bg-primary transition-all duration-300"/>
        <p className="text-sm text-right text-muted-foreground">第 {currentQuestionIndex + 1} / {totalQuestions} 题</p>
      </div>

      <QuizQuestionClient
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        selectedAnswer={userAnswers[currentQuestionIndex]}
        onAnswerSelect={handleAnswerSelect}
        onSubmitAnswer={handleSubmitAnswer}
        onPreviousQuestion={handlePreviousQuestion} // Pass handler
        isFirstQuestion={currentQuestionIndex === 0} // Pass flag
        isLastQuestion={currentQuestionIndex === totalQuestions - 1}
      />
    </div>
  );
}

