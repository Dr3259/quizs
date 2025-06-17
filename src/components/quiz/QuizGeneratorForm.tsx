"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { generateQuiz, type GenerateQuizInput, type GenerateQuizOutput } from "@/ai/flows/generate-quiz";
import { useQuiz } from "@/context/QuizContext";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2 } from "lucide-react";

const quizGeneratorSchema = z.object({
  topic: z.string().min(3, { message: "Topic must be at least 3 characters." }).max(100, { message: "Topic must be at most 100 characters." }),
  ageRange: z.string().min(1, { message: "Please select an age range." }),
  numberOfQuestions: z.coerce.number().min(1, { message: "Minimum 1 question." }).max(10, { message: "Maximum 10 questions." }),
});

type QuizGeneratorFormValues = z.infer<typeof quizGeneratorSchema>;

const ageRanges = [
  "Newborn (0-3 months)",
  "Infant (3-12 months)",
  "Toddler (1-3 years)",
  "Preschool (3-5 years)",
  "School-Age (6-12 years)",
  "Teenager (13-18 years)",
];

export default function QuizGeneratorForm() {
  const { startQuiz, setLoading, isLoading } = useQuiz();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<QuizGeneratorFormValues>({
    resolver: zodResolver(quizGeneratorSchema),
    defaultValues: {
      topic: "General Parenting Skills",
      ageRange: "Toddler (1-3 years)",
      numberOfQuestions: 5,
    },
  });

  async function onSubmit(values: QuizGeneratorFormValues) {
    setLoading(true);
    try {
      const input: GenerateQuizInput = {
        topic: values.topic,
        ageRange: values.ageRange,
        numberOfQuestions: values.numberOfQuestions,
      };
      const result: GenerateQuizOutput = await generateQuiz(input);
      
      if (result.quiz && result.quiz.length > 0) {
        startQuiz(result.quiz, { topic: values.topic, ageRange: values.ageRange, numberOfQuestions: values.numberOfQuestions });
        toast({
          title: "Quiz Generated!",
          description: "Your quiz is ready. Let's start!",
        });
        router.push("/quiz/take");
      } else {
        toast({
          variant: "destructive",
          title: "Quiz Generation Failed",
          description: "The AI could not generate a quiz with the provided parameters. Please try again or adjust your settings.",
        });
      }
    } catch (error: any) {
      console.error("Quiz generation error:", error);
      toast({
        variant: "destructive",
        title: "Quiz Generation Error",
        description: error.message || "An unexpected error occurred. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Quiz Topic</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Sleep Training, Nutrition, Positive Discipline"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Enter a specific topic for the parenting quiz.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="ageRange"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Child's Age Range</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an age range" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {ageRanges.map((range) => (
                    <SelectItem key={range} value={range}>
                      {range}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>
                Choose the age range this quiz should focus on.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="numberOfQuestions"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Number of Questions</FormLabel>
              <FormControl>
                <Input type="number" min="1" max="10" {...field} />
              </FormControl>
              <FormDescription>
                How many questions should the quiz have? (1-10)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6 px-8 shadow-lg transition-transform hover:scale-105" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-5 w-5" />
          )}
          Generate Quiz
        </Button>
      </form>
    </Form>
  );
}
