"use client";

import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, FileQuestion, RotateCcw, Home } from "lucide-react";
import SocialShareButtons from "./SocialShareButtons";
import { Separator } from "@/components/ui/separator";

export default function QuizResultsDisplay() {
  const { quiz, userAnswers, score, resetQuiz, quizSettings } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (!quiz || score === null || !quizSettings) {
      // If quiz data is missing, redirect to generate page.
      // This can happen if user directly navigates to /results or refreshes.
      router.replace("/generate-quiz");
    }
  }, [quiz, score, router, quizSettings]);

  if (!quiz || score === null || !quizSettings) {
    return (
         <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">No Results Found</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="mb-4">
                    Quiz results are not available. Please complete a quiz first.
                    </CardDescription>
                    <Button onClick={() => router.push('/generate-quiz')}>
                    Create a Quiz
                    </Button>
                </CardContent>
            </Card>
      </div>
    );
  }

  const percentageScore = Math.round((score / quiz.length) * 100);
  let feedbackMessage = "";
  if (percentageScore >= 80) feedbackMessage = "Excellent work, ParentPro!";
  else if (percentageScore >= 60) feedbackMessage = "Great job! Keep learning!";
  else if (percentageScore >= 40) feedbackMessage = "Good effort! There's room to grow.";
  else feedbackMessage = "Keep practicing! Every bit of knowledge helps.";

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
          <CardTitle className="text-4xl font-bold font-headline text-primary">Quiz Results</CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-1">
            Topic: {quizSettings.topic} for {quizSettings.ageRange}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 -mt-10">
            <div className="mx-auto bg-background p-6 rounded-full shadow-lg inline-block border-4 border-primary">
                 <p className="text-5xl font-bold text-primary">{percentageScore}%</p>
            </div>
            <p className="text-2xl font-semibold mt-4 text-foreground/90">You scored {score} out of {quiz.length}!</p>
            <p className="text-xl text-accent-foreground/80 mt-2">{feedbackMessage}</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-card-foreground flex items-center">
            <FileQuestion className="mr-2 h-6 w-6 text-primary" />
            Detailed Answers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {quiz.map((q, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === q.correctAnswer;
              return (
                <AccordionItem value={`item-${index}`} key={index} className="border-b-muted/50">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center w-full">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mr-3 shrink-0" />
                      )}
                      <span className="flex-grow font-medium text-card-foreground">Question {index + 1}: {q.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4 px-2 space-y-2 bg-muted/20 rounded-b-md">
                    <p className="text-sm">
                      <span className="font-semibold text-muted-foreground">Your answer: </span> 
                      <span className={isCorrect ? 'text-green-600' : 'text-red-600'}>{userAnswer || "Not answered"}</span>
                    </p>
                    {!isCorrect && (
                      <p className="text-sm">
                        <span className="font-semibold text-muted-foreground">Correct answer: </span> 
                        <span className="text-green-600">{q.correctAnswer}</span>
                      </p>
                    )}
                    <p className="text-sm font-semibold text-muted-foreground">Options:</p>
                    <ul className="list-disc list-inside pl-4 text-sm space-y-1">
                        {q.answers.map((ans, ansIdx) => (
                            <li key={ansIdx} className={`${ans === q.correctAnswer ? 'text-green-600 font-medium' : 'text-muted-foreground' } ${ans === userAnswer && ans !== q.correctAnswer ? 'line-through' : ''}`}>
                                {ans} {ans === q.correctAnswer && <CheckCircle2 className="inline h-4 w-4 ml-1" />}
                            </li>
                        ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
      
      <SocialShareButtons score={score} totalQuestions={quiz.length} quizTopic={quizSettings.topic} />

      <Separator className="my-8" />

      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
        <Button size="lg" onClick={handlePlayAgain} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
          <RotateCcw className="mr-2 h-5 w-5" /> Play Another Quiz
        </Button>
        <Button size="lg" variant="outline" onClick={handleGoHome} className="border-primary text-primary hover:bg-primary/10 shadow-md">
          <Home className="mr-2 h-5 w-5" /> Back to Home
        </Button>
      </div>
    </div>
  );
}
