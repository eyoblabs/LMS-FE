export type QuestionType =
  | "Multiple Choice"
  | "True/False"
  | "Essay"
  | "Short Answer"
  | "Audio Question"
  | "Oral Examination";

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options: QuizOption[];
  sampleAnswer?: string;
}

export interface QuizCard {
  id: string;
  title: string;
  subtitle: string;
  status: "Published" | "Draft";
  attemptsText: string;
}

export const QUESTION_TYPES: QuestionType[] = [
  "Multiple Choice",
  "True/False",
  "Essay",
  "Short Answer",
  "Audio Question",
  "Oral Examination",
];
