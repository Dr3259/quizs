
"use client";

import type { GenerateQuizOutput } from "@/ai/flows/generate-quiz";
import type { ReactNode } from "react";
import { createContext, useContext, useState, useCallback } from "react";

// QuizQuestion's 'correctAnswer' now represents a detailed explanation or ideal perspective,
// not necessarily a single "right" choice from 'answers'.
export type QuizQuestion = GenerateQuizOutput["quiz"][number];

interface QuizState {
  quiz: QuizQuestion[] | null;
  currentQuestionIndex: number;
  userAnswers: string[]; // Stores the user's selected answer string
  score: number | null; // Represents alignment with 'ideal perspectives' (percentage)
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

  // For this type of quiz, "score" might represent how many times the user's answer
  // matched an answer that leads to the "correctAnswer" (explanation/ideal perspective).
  // Or, more simply, it can be a count of completed questions for progress,
  // and the "result" page focuses on reflection rather than a traditional score.
  // For now, let's make the "score" represent a count of questions where the user's answer
  // was one of the provided options that the AI also thought was leading to the explanation
  // (assuming the "correctAnswer" field in the schema is an explanation that might be implicitly tied to one of the "answers").
  // Given the AI prompt change, `correctAnswer` is an explanation.
  // The "score" will represent how many user-selected answers align with the choice that leads to the explanation.
  // This is tricky if the AI doesn't explicitly link one of its `answers` to the `correctAnswer` explanation.
  //
  // Simpler approach: Score represents how many answers the user provided that align with *any* of the AI's provided "answers"
  // IF the "correctAnswer" is meant to be one of the "answers".
  // Given the new prompt: `correctAnswer` is an EXPLANATION.
  // The "score" will be how many user's chosen `answers` match the AI's `answers[0]` (assuming AI provides the "best" option first, then explains it in `correctAnswer`).
  // This is an assumption.
  //
  // Let's redefine score for this context:
  // Since the AI prompt says "correctAnswer" is an explanation, there's no single right/wrong for scoring in the traditional sense.
  // The "score" in QuizContext will represent how many answers the user selected, aligning with any of the options for that question.
  // If the `correctAnswer` field from AI is one of the `answers` options, then traditional scoring can be used.
  // The new prompt implies `correctAnswer` is *not* one of the `answers` options, but an explanation for the ideal choice.
  // For a "score" to make sense, we need a way to determine which answer choice is "best".
  // The simplest interpretation that fits the existing structure *without changing the Zod schema for output too much*
  // is to assume the AI is still meant to designate one of the `answers` as "correct" in the sense that it's the most aligned with mature thinking,
  // and then `correctAnswer` (the field name) is actually an *explanation* for *that* choice.
  //
  // Revisiting the AI prompt: "correctAnswer: z.string().describe('问题的参考答案或更优选项的解释。')"
  // This suggests `correctAnswer` is the explanation of the "best" option. It does NOT say which option is best.
  // This makes scoring difficult.
  //
  // For now, to keep `calculateScore` functional:
  // Let's assume the first answer in the `answers` array provided by the AI is implicitly the "most aligned" or "best" option.
  // This is an arbitrary choice but makes scoring possible without schema changes.
  // The results page will focus more on reflection.
  const calculateScore = useCallback(() => {
    setState((prevState) => {
      if (!prevState.quiz) return prevState;
      let alignedAnswers = 0;
      prevState.quiz.forEach((question, index) => {
        // Assume the first answer option is the "ideal" one for scoring purposes.
        if (question.answers.length > 0 && prevState.userAnswers[index] === question.answers[0]) {
          alignedAnswers++;
        }
      });
      return { ...prevState, score: alignedAnswers };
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
