export type StudentSubmissionStatus = "Pending" | "Submitted" | "Graded" | "Late" | "Missed";

export interface StudentAssignment {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  dueDate: string;
  maxScore: number;
  instructions?: string;
  submissionStatus: StudentSubmissionStatus;
  score?: number | null;
  feedback?: string | null;
  submittedAt?: string | null;
}

export interface StudentQuiz {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  questionCount: number;
  durationMinutes: number;
  passingScore: number;
  bestScore?: number | null;
  attemptsCount: number;
  isPassed: boolean;
  status: "Available" | "Completed" | "Locked";
}

export interface StudentLiveClass {
  id: string;
  title: string;
  courseTitle: string;
  teacherName: string;
  scheduledAt: string;
  durationMinutes: number;
  status: "Upcoming" | "Live" | "Ended";
  roomUrl?: string;
  joinToken?: string;
}
