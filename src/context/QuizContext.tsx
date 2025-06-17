
"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState, useCallback } from "react";
import { predefinedQuizQuestions, type PredefinedQuizQuestion, defaultQuizTitle } from "@/lib/predefined-quiz";

// 更新 QuizQuestion 类型以匹配预定义题目的结构
export type QuizQuestion = PredefinedQuizQuestion;

interface QuizState {
  quiz: QuizQuestion[] | null;
  currentQuestionIndex: number;
  userAnswers: string[]; // 存储用户选择的答案字符串
  score: number | null; // 代表答对的题目数量
  quizTitle: string | null;
}

interface QuizContextType extends QuizState {
  startQuiz: () => void;
  answerQuestion: (answer: string) => void;
  nextQuestion: () => number; // 返回新的索引，如果结束则为 -1
  calculateScore: () => void;
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const initialState: QuizState = {
  quiz: null,
  currentQuestionIndex: 0,
  userAnswers: [],
  score: null,
  quizTitle: null,
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<QuizState>(initialState);

  const startQuiz = useCallback(() => {
    const questions = predefinedQuizQuestions;
    setState({
      ...initialState,
      quiz: questions,
      userAnswers: new Array(questions.length).fill(""),
      quizTitle: defaultQuizTitle, // 使用预定义的标题
      currentQuestionIndex: 0, // 确保从第一题开始
      score: null, // 重置分数
    });
  }, []);

  const answerQuestion = useCallback((answer: string) => {
    setState((prevState) => {
      if (!prevState.quiz) return prevState;
      const newUserAnswers = [...prevState.userAnswers];
      newUserAnswers[prevState.currentQuestionIndex] = answer;
      return { ...prevState, userAnswers: newUserAnswers };
    });
  }, []);

  const nextQuestion = useCallback((): number => {
    let newIndex = -1;
    setState((prevState) => {
      if (!prevState.quiz || prevState.currentQuestionIndex >= prevState.quiz.length - 1) {
        return prevState; 
      }
      newIndex = prevState.currentQuestionIndex + 1;
      return { ...prevState, currentQuestionIndex: newIndex };
    });
    return newIndex;
  }, []);

  const calculateScore = useCallback(() => {
    setState((prevState) => {
      if (!prevState.quiz) return prevState;
      let correctAnswersCount = 0;
      prevState.quiz.forEach((question, index) => {
        const userAnswer = prevState.userAnswers[index];
        if (userAnswer === question.answers[question.correctAnswerIndex]) {
          correctAnswersCount++;
        }
      });
      return { ...prevState, score: correctAnswersCount };
    });
  }, []);

  const resetQuiz = useCallback(() => {
    startQuiz(); // 重置时直接调用 startQuiz 重新加载预定义题目
  }, [startQuiz]);

  return (
    <QuizContext.Provider
      value={{
        ...state,
        startQuiz,
        answerQuestion,
        nextQuestion,
        calculateScore,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = (): QuizContextType => {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
};
