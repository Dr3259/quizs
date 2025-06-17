"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import QuizQuestionClient from "./QuizQuestionClient";
import { Progress } from "@/components/ui/progress";
import { Button } from "../ui/button";
import { RotateCcw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export default function QuizDisplay() {
  const {
    quiz,
    currentQuestionIndex,
    userAnswers,
    answerQuestion,
    nextQuestion,
    calculateScore,
    resetQuiz,
    quizSettings,
  } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!quiz) {
      router.replace("/generate-quiz");
    }
  }, [quiz, router]);

  if (!quiz || !quizSettings) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl font-headline">No Quiz Loaded</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription className="mb-4">
                It seems there's no quiz ready. Please generate one first.
                </CardDescription>
                <Button onClick={() => router.push('/generate-quiz')}>
                Create a Quiz
                </Button>
            </CardContent>
        </Card>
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
  
  const handleResetQuiz = () => {
    resetQuiz();
    router.push("/generate-quiz");
  };

  return (
    <div className="container mx-auto max-w-2xl py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold font-headline text-primary-foreground/90">{quizSettings.topic}</h1>
            <p className="text-muted-foreground">Age Range: {quizSettings.ageRange}</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleResetQuiz} className="text-destructive-foreground border-destructive hover:bg-destructive/10 hover:text-destructive">
          <RotateCcw className="mr-2 h-4 w-4" /> Reset Quiz
        </Button>
      </div>

      <div className="space-y-2">
        <Progress value={progressPercentage} aria-label={`Quiz progress: ${Math.round(progressPercentage)}%`} className="w-full h-3 [&>div]:bg-primary transition-all duration-300"/>
        <p className="text-sm text-right text-muted-foreground">{currentQuestionIndex + 1} of {totalQuestions} questions</p>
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
