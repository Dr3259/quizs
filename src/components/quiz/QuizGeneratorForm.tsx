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
  topic: z.string().min(2, { message: "主题至少需要2个字符。" }).max(50, { message: "主题最多不超过50个字符。" }),
  ageRange: z.string().min(1, { message: "请选择一个年龄段。" }),
  numberOfQuestions: z.coerce.number().min(1, { message: "最少1个问题。" }).max(10, { message: "最多10个问题。" }),
});

type QuizGeneratorFormValues = z.infer<typeof quizGeneratorSchema>;

const ageRanges = [
  "新生儿 (0-3 个月)",
  "婴儿 (3-12 个月)",
  "幼儿 (1-3 岁)",
  "学龄前 (3-5 岁)",
  "学龄期 (6-12 岁)",
  "青少年 (13-18 岁)",
];

export default function QuizGeneratorForm() {
  const { startQuiz, setLoading, isLoading } = useQuiz();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<QuizGeneratorFormValues>({
    resolver: zodResolver(quizGeneratorSchema),
    defaultValues: {
      topic: "通用育儿技巧",
      ageRange: "幼儿 (1-3 岁)",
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
          title: "问答已生成！",
          description: "您的问答已准备就绪，开始吧！",
        });
        router.push("/quiz/take");
      } else {
        toast({
          variant: "destructive",
          title: "问答生成失败",
          description: "AI 未能根据提供的参数生成问答。请重试或调整您的设置。",
        });
      }
    } catch (error: any) {
      console.error("问答生成错误:", error);
      toast({
        variant: "destructive",
        title: "问答生成错误",
        description: error.message || "发生未知错误，请重试。",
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
              <FormLabel className="text-lg">问答主题</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="例如：睡眠训练、营养、积极管教"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                输入育儿问答的具体主题。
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
              <FormLabel className="text-lg">孩子年龄段</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="选择一个年龄段" />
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
                选择此问答应关注的年龄段。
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
              <FormLabel className="text-lg">问题数量</FormLabel>
              <FormControl>
                <Input type="number" min="1" max="10" {...field} />
              </FormControl>
              <FormDescription>
                问答应包含多少个问题？ (1-10)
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
          生成问答
        </Button>
      </form>
    </Form>
  );
}
