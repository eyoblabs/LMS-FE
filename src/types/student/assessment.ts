export interface AssessmentOption {
  id: string;
  label: string;
  text: string;
}

export interface AssessmentQuestion {
  id: string;
  number: number;
  text: string;
  options: AssessmentOption[];
}

export interface AssessmentCard {
  id: string;
  moduleLabel: string;
  title: string;
  subtitle: string;
  questionCount: number;
  timeLimitMinutes: number;
  passingScorePercent: number;
  attemptsUsed: number;
  autoSaveNote: string;
}

export interface AssessmentSession {
  assessmentId: string;
  totalQuestions: number;
  currentPage: number;
  timeRemainingSeconds: number;
  questions: AssessmentQuestion[];
  selectedAnswers: Record<string, string>;
}
