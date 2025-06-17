
"use client";

import type { GenerateQuizOutput } from "@/ai/flows/generate-quiz";
import type { ReactNode } from "react";
import { createContext, useContext, useState, useCallback } from "react";

export type QuizQuestion = GenerateQuizOutput["quiz"][number];

interface QuizState {
  quiz: QuizQuestion[] | null;
  currentQuestionIndex: number;
  userAnswers: string[];
  score: number | null;
  quizSettings: {
    topic: string;
    ageRange: string;
    numberOfQuestions: number;
  } | null;
  isLoading: boolean;
}

interface QuizContextType extends QuizState {
  startQuiz: (quizData: QuizQuestion[], settings: QuizState['quizSettings']) => void;
  answerQuestion: (answer: string) => void;
  nextQuestion: () => number; // Returns new index or -1 if finished
  calculateScore: () => void;
  resetQuiz: () => void;
  setLoading: (loading: boolean) => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const initialState: QuizState = {
  quiz: null,
  currentQuestionIndex: 0,
  userAnswers: [],
  score: null,
  quizSettings: null,
  isLoading: false,
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<QuizState>(initialState);

  const startQuiz = useCallback((quizData: QuizQuestion[], settings: QuizState['quizSettings']) => {
    setState({
      ...initialState,
      quiz: quizData,
      userAnswers: new Array(quizData.length).fill(""),
      quizSettings: settings,
      isLoading: false,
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
      let correctAnswers = 0;
      prevState.quiz.forEach((question, index) => {
        if (question.correctAnswer === prevState.userAnswers[index]) {
          correctAnswers++;
        }
      });
      return { ...prevState, score: correctAnswers };
    });
  }, []);

  const resetQuiz = useCallback(() => {
    setState(initialState);
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    setState(prevState => ({ ...prevState, isLoading: loading }));
  }, []);

  return (
    <QuizContext.Provider
      value={{
        ...state,
        startQuiz,
        answerQuestion,
        nextQuestion,
        calculateScore,
        resetQuiz,
        setLoading,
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
