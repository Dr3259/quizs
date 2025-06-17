
"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState, useCallback } from "react";
import { predefinedQuizQuestions, type PredefinedQuizQuestion, type AnswerOption, defaultQuizTitle } from "@/lib/predefined-quiz";

// QuizQuestion 类型现在直接使用 PredefinedQuizQuestion
export type QuizQuestion = PredefinedQuizQuestion;

interface QuizState {
  quiz: QuizQuestion[] | null;
  currentQuestionIndex: number;
  userAnswers: string[]; // 存储用户选择的答案文本
  score: number | null; // 代表累积的分数
  quizTitle: string | null;
  maxPossibleScore: number; // 新增：存储最高可能得分
}

interface QuizContextType extends QuizState {
  startQuiz: () => void;
  answerQuestion: (answerText: string) => void;
  nextQuestion: () => number;
  previousQuestion: () => number; // New function
  calculateScore: () => void;
  resetQuiz: () => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const calculateMaxScore = (questions: QuizQuestion[]): number => {
  return questions.reduce((totalMax, question) => {
    const maxPointsInQuestion = Math.max(...question.answers.map(ans => ans.points));
    return totalMax + maxPointsInQuestion;
  }, 0);
};

const initialState: QuizState = {
  quiz: null,
  currentQuestionIndex: 0,
  userAnswers: [],
  score: null,
  quizTitle: null,
  maxPossibleScore: 0,
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<QuizState>(initialState);

  const startQuiz = useCallback(() => {
    const questions = predefinedQuizQuestions;
    const maxScore = calculateMaxScore(questions);
    setState({
      ...initialState,
      quiz: questions,
      userAnswers: new Array(questions.length).fill(""),
      quizTitle: defaultQuizTitle,
      currentQuestionIndex: 0,
      score: null,
      maxPossibleScore: maxScore,
    });
  }, []);

  const answerQuestion = useCallback((answerText: string) => {
    setState((prevState) => {
      if (!prevState.quiz) return prevState;
      const newUserAnswers = [...prevState.userAnswers];
      newUserAnswers[prevState.currentQuestionIndex] = answerText;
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

  const previousQuestion = useCallback((): number => {
    let newIndex = -1;
    setState((prevState) => {
      if (prevState.currentQuestionIndex <= 0) {
        return prevState;
      }
      newIndex = prevState.currentQuestionIndex - 1;
      return { ...prevState, currentQuestionIndex: newIndex };
    });
    return newIndex;
  }, []);


  const calculateScore = useCallback(() => {
    setState((prevState) => {
      if (!prevState.quiz) return prevState;
      let currentTotalScore = 0;
      prevState.quiz.forEach((question, index) => {
        const userAnswerText = prevState.userAnswers[index];
        const selectedAnswerObject = question.answers.find(ans => ans.text === userAnswerText);
        if (selectedAnswerObject) {
          currentTotalScore += selectedAnswerObject.points;
        }
      });
      return { ...prevState, score: currentTotalScore };
    });
  }, []);

  const resetQuiz = useCallback(() => {
    startQuiz();
  }, [startQuiz]);

  return (
    <QuizContext.Provider
      value={{
        ...state,
        startQuiz,
        answerQuestion,
        nextQuestion,
        previousQuestion, // Expose new function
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

