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
    calculateScore,
    resetQuiz, // Renamed from handleResetQuiz for clarity, actual reset logic is in context
    quizTitle,
    startQuiz, // Added startQuiz to initialize if not already
  } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    // If there's no quiz data in context, initialize it with predefined questions
    if (!quiz) {
      startQuiz();
    }
  }, [quiz, startQuiz]);

  if (!quiz || !quizTitle) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center p-8">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">正在加载评测题目...</p>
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
      calculateScore(); // Calculate score before navigating
      router.push("/quiz/results");
    }
  };
  
  const handleReset = () => {
    resetQuiz(); // This now calls startQuiz() internally in the context
    // No need to navigate, as startQuiz resets the state and QuizDisplay will re-render
  };

  return (
    <div className="container mx-auto max-w-2xl py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline text-primary-foreground/90">{quizTitle}</h1>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset} className="text-destructive-foreground border-destructive hover:bg-destructive/10 hover:text-destructive">
          <RotateCcw className="mr-2 h-4 w-4" /> 重置评测
        </Button>
      </div>

      <div className="space-y-2">
        <Progress value={progressPercentage} aria-label={`评测进度: ${Math.round(progressPercentage)}%`} className="w-full h-3 [&>div]:bg-primary transition-all duration-300"/>
        <p className="text-sm text-right text-muted-foreground">第 {currentQuestionIndex + 1} / {totalQuestions} 题</p>
      </div>

      <QuizQuestionClient
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        selectedAnswer={userAnswers[currentQuestionIndex]}
        onAnswerSelect={handleAnswerSelect}
        onSubmitAnswer={handleSubmitAnswer}
        isLastQuestion={currentQuestionIndex === totalQuestions - 1}
      />
    </div>
  );
}
