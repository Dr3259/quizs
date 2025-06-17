// src/ai/flows/generate-quiz.ts
'use server';
/**
 * @fileOverview 一个问答生成AI代理。
 *
 * - generateQuiz - 处理问答生成过程的函数。
 * - GenerateQuizInput - generateQuiz 函数的输入类型。
 * - GenerateQuizOutput - generateQuiz 函数的返回类型。
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('问答的主题。'),
  ageRange: z.string().describe('问答适用的年龄段。'),
  numberOfQuestions: z.number().describe('问答中的问题数量。'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  quiz: z.array(
    z.object({
      question: z.string().describe('问答问题。'),
      answers: z.array(z.string()).describe('问题的可能答案。'),
      correctAnswer: z.string().describe('问题的正确答案。'),
    })
  ).
describe('生成的问答问题、答案和正确答案。'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `你是一个为家长设计的问答生成器。

你将根据指定的主题和年龄段生成一个关于育儿的问答。
这个问答将包含指定数量的问题，每个问题都有可能的答案和正确答案。

主题: {{{topic}}}
年龄段: {{{ageRange}}}
问题数量: {{{numberOfQuestions}}}

请输出一个符合以下模式的 JSON 对象:
${JSON.stringify(GenerateQuizOutputSchema)}`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
