export interface Cohort {
  id: string;
  name: string;
  nameAmharic?: string;
  course: string;
  courseTitle?: string;
  teacher: string;
  teacherEmail?: string;
  startsAt?: string;
  endsAt?: string;
  maxStudents?: number;
  studentCount?: number;
  isFull?: boolean;
  isCancelled?: boolean;
  cancelledReason?: string;
  createdAt?: string;
}

export interface CohortPayload {
  name: string;
  name_amharic?: string;
  course: string;
  teacher?: string;
  max_students?: number;
  starts_at?: string;
  ends_at?: string;
}

export interface CohortEnrollment {
  id: string;
  cohort: string;
  cohortName?: string;
  student: string;
  studentEmail?: string;
  enrolledAt?: string;
  isActive?: boolean;
}

export interface Certificate {
  id: string;
  student?: string;
  studentName?: string;
  course: string;
  courseTitle?: string;
  certificateNumber?: string;
  status?: string;
  issuedAt?: string;
  qrCodeUrl?: string;
  pdfUrl?: string;
  isRevoked?: boolean;
  revokedReason?: string;
}

export interface ModerationItem {
  id: string;
  contentType: string;
  contentTypeName?: string;
  objectId?: string;
  status: string;
  requester?: string;
  requesterName?: string;
  reviewerName?: string;
  digitalSignature?: string;
  reviewNotes?: string;
  reviewedAt?: string;
  createdAt?: string;
}

export interface ModerationPayload {
  contentType: string;
  objectId?: string;
  metadata?: Record<string, unknown>;
}

export interface AudioAssignment {
  id: string;
  lesson: string;
  lessonTitle?: string;
  title: string;
  instructions?: string;
  maxDurationSeconds?: number;
  dueDate?: string;
  createdAt?: string;
}

export interface AudioSubmission {
  id: string;
  student: string;
  assignment: string;
  assignmentTitle?: string;
  audioFile?: string;
  status?: string;
  attempts?: number;
  feedback?: AudioFeedback;
  createdAt?: string;
}

export interface AudioFeedback {
  id: string;
  submission: string;
  teacher?: string;
  teacherName?: string;
  feedbackAudioFile?: string;
  grade?: number;
  notes?: string;
  createdAt?: string;
}

export interface FeeSchedule {
  id: string;
  course: string;
  amount: number;
  currency: string;
  displayAmount?: string;
  dueDate?: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface FeePayload {
  amount: number;
  currency?: string;
  due_date?: string;
  is_active?: boolean;
}

export interface ProgressInsight {
  id: string;
  student: string;
  studentName?: string;
  course: string;
  courseTitle?: string;
  category: string;
  severity: string;
  summary: string;
  evidence?: string;
  recommendation?: string;
  isResolved: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface TeacherAnalytics {
  totalRevenue: number;
  totalStudents: number;
  activeCourses: number;
  averageRating: number;
  activeCoursesDelta: number;
  totalStudentsDelta: number;
  averageRatingDelta: number | null;
  revenueDelta: number | null;
  activeLearners: number;
  activeLearnersLastMonth: number;
  activeLearnersDelta: number;
  courseCompletion: number;
  courseCompletionDelta: number;
  pendingReviews: number;
  pendingReviewsToday: number;
  revenueByMonth: { month: string; amount: number }[];
  studentGrowth: { month: string; students: number }[];
  engagementByWeek: { label: string; value: number }[];
  courseCompletionBreakdown: { name: string; value: number }[];
  lessonDropoff: { lesson: string; dropoff: string }[];
}

export interface TeacherNotification {
  id: string;
  type: "warning" | "success" | "submission" | "enrollment";
  title: string;
  description: string;
  time: string;
  category: "Announcements" | "Messages" | "Email" | "Push";
  isRead?: boolean;
  readAt?: string | null;
}

export interface TeacherSettings {
  notifications: {
    submissions: boolean;
    reviews: boolean;
    reminders: boolean;
    messages: boolean;
    digest: boolean;
  };
  language: "English" | "አማርኛ";
}

export interface TeacherProfileData {
  id?: string;
  fullName: string;
  phone: string;
  email: string;
  ordinationTitle: string;
  bio: string;
  avatarUrl?: string;
  subjectsTaught: string[];
  weeklyAvailability: string[];
}
