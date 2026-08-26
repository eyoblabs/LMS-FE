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

/** Backend `Question.question_type` values (assessments app). */
export type BackendQuestionType = "mcq" | "true_false" | "short";

export const QUESTION_TYPE_TO_BACKEND: Record<QuestionType, BackendQuestionType> = {
  "Multiple Choice": "mcq",
  "True/False": "true_false",
  Essay: "short",
  "Short Answer": "short",
  "Audio Question": "short",
  "Oral Examination": "short",
};

/** Answer-template presets used when a question's type changes. */
export function buildOptionsForType(type: QuestionType): QuizOption[] {
  if (type === "Multiple Choice") {
    return [
      { id: `opt-${crypto.randomUUID()}-1`, text: "", isCorrect: true },
      { id: `opt-${crypto.randomUUID()}-2`, text: "", isCorrect: false },
      { id: `opt-${crypto.randomUUID()}-3`, text: "", isCorrect: false },
    ];
  }
  if (type === "True/False") {
    return [
      { id: `opt-${crypto.randomUUID()}-t`, text: "True", isCorrect: true },
      { id: `opt-${crypto.randomUUID()}-f`, text: "False", isCorrect: false },
    ];
  }
  return [];
}

/** True when the type renders fixed, non-editable choices. */
export function hasFixedOptions(type: QuestionType): boolean {
  return type === "True/False";
}

/** True when the type collects a written sample answer / rubric instead of choices. */
export function usesSampleAnswer(type: QuestionType): boolean {
  return type === "Essay" || type === "Short Answer" || type === "Audio Question" || type === "Oral Examination";
}
