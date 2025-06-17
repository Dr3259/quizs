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
  topic: z.string().min(2, { message: "主题至少需要2个字符。" }).max(100, { message: "主题最多不超过100个字符。" }),
  ageRange: z.string().min(1, { message: "请选择一个人生阶段。" }),
  numberOfQuestions: z.coerce.number().min(3, { message: "最少3个问题。" }).max(10, { message: "最多10个问题。" }),
});

type QuizGeneratorFormValues = z.infer<typeof quizGeneratorSchema>;

const lifeStages = [
  "单身探索期",
  "恋爱磨合期",
  "婚姻筹备期",
  "新婚适应期",
  "备孕进行时",
  "新手爸妈期",
  "孩子成长期",
  "空巢家庭期",
];

export default function QuizGeneratorForm() {
  const { startQuiz, setLoading, isLoading } = useQuiz();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<QuizGeneratorFormValues>({
    resolver: zodResolver(quizGeneratorSchema),
    defaultValues: {
      topic: "对婚姻的期望和责任",
      ageRange: "恋爱磨合期",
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
          title: "评测已生成！",
          description: "您的专属问答已准备就绪，开始深入思考吧！",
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
              <FormLabel className="text-lg">评测主题</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="例如：共同成长、育儿理念、家庭财务规划、婆媳关系处理"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                输入您想深入思考的具体主题。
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
              <FormLabel className="text-lg">人生阶段/关系状态</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="选择您当前的阶段" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {lifeStages.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>
                选择此评测应侧重的阶段。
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
                <Input type="number" min="3" max="10" {...field} />
              </FormControl>
              <FormDescription>
                评测应包含多少个问题？ (3-10)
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
          生成评测问答
        </Button>
      </form>
    </Form>
  );
}
