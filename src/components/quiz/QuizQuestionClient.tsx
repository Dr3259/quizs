"use client";

import type { QuizQuestion } from "@/context/QuizContext";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Check, ArrowRight } from "lucide-react";

interface QuizQuestionClientProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | undefined;
  onAnswerSelect: (answer: string) => void;
  onSubmitAnswer: () => void;
  isLastQuestion: boolean;
}

export default function QuizQuestionClient({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onSubmitAnswer,
  isLastQuestion,
}: QuizQuestionClientProps) {
  const [currentSelection, setCurrentSelection] = useState<string | undefined>(selectedAnswer);

  useEffect(() => {
    setCurrentSelection(selectedAnswer);
  }, [selectedAnswer, questionNumber]);

  const handleRadioChange = (value: string) => {
    setCurrentSelection(value);
    onAnswerSelect(value);
  };

  return (
    <Card className="w-full shadow-lg bg-card transition-all duration-500 ease-in-out transform hover:scale-[1.01]">
      <CardHeader>
        <CardDescription className="text-muted-foreground">
          Question {questionNumber} of {totalQuestions}
        </CardDescription>
        <CardTitle className="text-2xl font-headline text-card-foreground">{question.question}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={currentSelection} onValueChange={handleRadioChange} className="space-y-3">
          {question.answers.map((answer, index) => (
            <Label
              key={index}
              htmlFor={`q${questionNumber}-ans${index}`}
              className={`flex items-center space-x-3 p-4 rounded-md border cursor-pointer transition-all duration-200 ease-in-out
                ${currentSelection === answer ? 'bg-primary/20 border-primary ring-2 ring-primary' : 'bg-background hover:bg-muted/50'}
              `}
            >
              <RadioGroupItem value={answer} id={`q${questionNumber}-ans${index}`} />
              <span className="text-base text-foreground">{answer}</span>
            </Label>
          ))}
        </RadioGroup>
        <Button
          onClick={onSubmitAnswer}
          className="mt-8 w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-3 px-6 shadow-md"
          disabled={!currentSelection}
          aria-label={isLastQuestion ? "Finish Quiz" : "Next Question"}
        >
          {isLastQuestion ? "Finish Quiz" : "Next Question"}
          {isLastQuestion ? <Check className="ml-2 h-5 w-5" /> : <ArrowRight className="ml-2 h-5 w-5" />}
        </Button>
      </CardContent>
    </Card>
  );
}
