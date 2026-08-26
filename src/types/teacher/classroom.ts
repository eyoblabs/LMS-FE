export interface LiveClass {
  id: string;
  title: string;
  courseId: string;
  scheduledAt: string;
  durationMinutes: number;
  status: "Scheduled" | "Live" | "Completed" | "Cancelled";
  meetingLink?: string;
  attendees?: { initials: string; avatarUrl?: string }[];
}

export interface LiveClassPayload {
  course: string;
  title: string;
  description?: string;
  scheduled_at: string;
}

export interface TeacherJoinToken {
  token: string;
  url: string;
  room_name: string;
  identity: string;
  is_teacher: boolean;
}

export interface TeacherAssignment {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  dueDate: string;
  submittedCount: number;
  totalStudents: number;
  status: "Active" | "Draft" | "Closed";
}

export interface TeacherSubmission {
  id: string;
  student: string;
  studentName: string;
  textBody?: string;
  fileName?: string;
  fileKey?: string;
  status: string;
  score?: number;
  feedback?: string;
  submittedAt?: string;
  isLate?: boolean;
}

export interface TeacherQuiz {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  questionCount: number;
  durationMinutes: number;
  attemptsCount: number;
  status: "Published" | "Draft";
}

export interface TeacherQuizQuestionPayload {
  text: string;
  question_type: "mcq" | "true_false" | "short";
  choices?: { text: string; is_correct: boolean }[];
}

export interface TeacherQuizPayload {
  lesson: string;
  title: string;
  description?: string;
  time_limit_minutes?: number;
  passing_score?: number;
  max_attempts?: number;
  randomize_order?: boolean;
  questions?: TeacherQuizQuestionPayload[];
}

export interface TeacherAttempt {
  id: string;
  studentName?: string;
  quizTitle?: string;
  score?: number | null;
  passed?: boolean | null;
  submittedAt?: string;
  attemptNumber?: number;
}
