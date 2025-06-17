// src/ai/flows/generate-quiz.ts
'use server';
/**
 * @fileOverview 一个针对人生重要阶段（如婚姻、育儿）的评估问答生成AI代理。
 *
 * - generateQuiz - 处理问答生成过程的函数。
 * - GenerateQuizInput - generateQuiz 函数的输入类型。
 * - GenerateQuizOutput - generateQuiz 函数的返回类型。
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('问答的主题，例如：婚姻观念、育儿责任、家庭财务规划等。'),
  ageRange: z.string().describe('用户当前所处的人生阶段或关系状态。'),
  numberOfQuestions: z.number().describe('问答中的问题数量。'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  quiz: z.array(
    z.object({
      question: z.string().describe('问答问题。'),
      answers: z.array(z.string()).describe('问题的可能答案。'),
      correctAnswer: z.string().describe('问题的参考答案或更优选项的解释。'),
    })
  ).
describe('生成的问答问题、答案和参考答案解释。'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `你是一个帮助用户评估其对于婚姻、生育及为人父母的准备度和成熟度的问答生成器。

你将根据指定的主题和用户所处的人生阶段生成相关的思考性问答。
这些问答旨在引发用户对相关责任、期望和挑战进行深入思考。
“正确答案”在这里更多是指向一个更成熟、更负责任的思考方向或普遍认同的积极观念的解释，而非绝对的对错。

主题: {{{topic}}}
人生阶段: {{{ageRange}}}
问题数量: {{{numberOfQuestions}}}

请输出一个符合以下模式的 JSON 对象，其中 correctAnswer 应为对该选项的解释或为何该选项更优的说明:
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
