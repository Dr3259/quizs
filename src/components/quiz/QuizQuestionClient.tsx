
"use client";

import type { QuizQuestion, AnswerOption } from "@/context/QuizContext";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Check, ArrowRight, ArrowLeft } from "lucide-react"; // Import ArrowLeft

interface QuizQuestionClientProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | undefined;
  onAnswerSelect: (answerText: string) => void;
  onSubmitAnswer: () => void;
  onPreviousQuestion: () => void; // New prop
  isFirstQuestion: boolean; // New prop
  isLastQuestion: boolean;
}

export default function QuizQuestionClient({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onSubmitAnswer,
  onPreviousQuestion, // Destructure new prop
  isFirstQuestion, // Destructure new prop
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
    <Card className="w-full shadow-xl bg-card transition-all duration-300 ease-in-out transform hover:shadow-2xl">
      <CardHeader className="p-6 md:p-8">
        <CardDescription className="text-base text-muted-foreground mb-1">
          第 {questionNumber} / {totalQuestions} 题
        </CardDescription>
        <CardTitle className="text-2xl md:text-3xl font-headline text-card-foreground leading-tight">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="p-6 md:p-8">
        <RadioGroup value={currentSelection} onValueChange={handleRadioChange} className="space-y-4">
          {question.answers.map((answerOpt, index) => (
            <Label
              key={index}
              htmlFor={`q${questionNumber}-ans${index}`}
              className={`flex items-start space-x-3 p-4 md:p-5 rounded-lg border-2 cursor-pointer transition-all duration-200 ease-in-out
                ${currentSelection === answerOpt.text
                  ? 'bg-primary/10 border-primary ring-2 ring-primary shadow-md'
                  : 'bg-background hover:bg-muted/70 border-border hover:border-primary/50'}
              `}
            >
              <RadioGroupItem value={answerOpt.text} id={`q${questionNumber}-ans${index}`} className="mt-1 flex-shrink-0" />
              <span className="text-base md:text-lg text-foreground leading-normal">{answerOpt.text}</span>
            </Label>
          ))}
        </RadioGroup>
        <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4">
          <Button
            variant="outline"
            onClick={onPreviousQuestion}
            disabled={isFirstQuestion}
            className="text-lg py-3.5 px-8 shadow-md border-muted-foreground/50 hover:border-primary/70 hover:bg-muted/50"
            aria-label="上一题"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            上一题
          </Button>
          <Button
            onClick={onSubmitAnswer}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-3.5 px-8 shadow-lg transition-transform hover:scale-105"
            disabled={!currentSelection}
            aria-label={isLastQuestion ? "完成问答" : "下一题"}
          >
            {isLastQuestion ? "完成问答" : "下一题"}
            {isLastQuestion ? <Check className="ml-2 h-5 w-5" /> : <ArrowRight className="ml-2 h-5 w-5" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

