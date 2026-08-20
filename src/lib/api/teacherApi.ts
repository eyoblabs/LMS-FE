import axiosInstance from '@/lib/axios';
import { Course, LiveClass, TeacherAnalytics, PaginatedResponse, Student } from '@/types/teacher';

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

export interface TeacherLesson {
  id: string;
  title: string;
  order: number;
  videoUrl?: string;
  hlsMasterUrl?: string;
  transcodingStatus?: "pending" | "processing" | "completed" | "failed";
  transcodingError?: string;
  audioUrl?: string;
  pdfUrl?: string;
  durationSeconds?: number;
  isPreview?: boolean;
}

export interface TeacherCourseDetail extends Course {
  lessons: TeacherLesson[];
  titleAmharic?: string | null;
  courseType?: string | null;
  isFree?: boolean;
  priceAmount?: number;
  isPublished?: boolean;
  teacherName?: string;
}

export interface CoursePayload {
  title: string;
  title_amharic?: string;
  course_type?: "short_term" | "long_term";
  is_free?: boolean;
  price?: number;
}

export interface LessonPayload {
  title: string;
  order?: number;
  video_url?: string;
  hls_master_url?: string;
  transcoding_status?: "pending" | "processing" | "completed" | "failed";
  transcoding_error?: string;
  audio_url?: string;
  pdf_url?: string;
  duration_seconds?: number;
  is_preview?: boolean;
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

export interface TeacherQuizPayload {
  lesson: string;
  title: string;
  description?: string;
  time_limit_minutes?: number;
  passing_score?: number;
  max_attempts?: number;
  randomize_order?: boolean;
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

export interface CounselingMessage {
  id: string;
  student: {
    id: string;
    name?: string;
    email?: string;
  } | null;
  spiritualFather: {
    id: string;
    name?: string;
    email?: string;
  } | null;
  content?: string;
  isRead?: boolean;
  createdAt?: string;
}

export interface MessagingContact {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  profilePicture?: string | null;
}

export interface MessagingConversation {
  id: string;
  otherParticipant: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    role?: string;
    profilePicture?: string | null;
  } | null;
  lastMessage: {
    id: string;
    content: string;
    messageType?: string;
    senderId: string;
    createdAt: string;
    fileName?: string;
  } | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface MessagingMessage {
  id: string;
  conversation: string;
  sender: {
    id: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    role?: string;
  };
  messageType?: string;
  content: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  voiceDuration?: number;
  isRead: boolean;
  createdAt: string;
}

export interface AiDocument {
  id: string;
  title: string;
  author?: string;
  language?: string;
  isActive: boolean;
  file?: string | null;
  status: string;
  errorMessage?: string;
  createdAt?: string;
}

export interface AiDocumentPayload {
  title?: string;
  author?: string;
  language?: string;
  is_active?: boolean;
}

export type AiAgentType =
  | "THEOLOGICAL_REASONER"
  | "GEEZ_TRANSLATOR";

export interface AiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  audioUrl?: string | null;
  citations: number[];
  createdAt?: string;
}

export interface AiConversation {
  id: string;
  user?: string;
  title: string;
  agentType?: string;
  messages: AiChatMessage[];
  createdAt?: string;
}

export interface AiChatReply {
  conversation: AiConversation | null;
  latestReply: string;
  citations: number[];
}

export interface AiQuizChoice {
  text: string;
  isCorrect: boolean;
}

export interface AiQuizQuestion {
  text: string;
  choices: AiQuizChoice[];
}

export interface AiQuizResult {
  success: boolean;
  quizId: string;
  title: string;
  questionCount: number;
  questions: AiQuizQuestion[];
}

/**
 * Teacher API Service
 * Maps to Next.js API Route Handlers under /api/teacher/
 * using Axios instance exclusively.
 */
export const teacherApi = {
  // Courses
  getCourses: async () => {
    const response = await axiosInstance.get<PaginatedResponse<Course>>('/api/teacher/courses');
    return response.data;
  },

  createCourse: async (payload: CoursePayload) => {
    const response = await axiosInstance.post<Course>('/api/teacher/courses', payload);
    return response.data;
  },

  getCourseDetail: async (courseId: string) => {
    const response = await axiosInstance.get<TeacherCourseDetail>(`/api/teacher/courses/${courseId}`);
    return response.data;
  },

  updateCourse: async (courseId: string, payload: Partial<CoursePayload>) => {
    const response = await axiosInstance.patch<Course>(`/api/teacher/courses/${courseId}`, payload);
    return response.data;
  },

  deleteCourse: async (courseId: string) => {
    const response = await axiosInstance.delete(`/api/teacher/courses/${courseId}`);
    return response.data;
  },

  publishCourse: async (courseId: string) => {
    const response = await axiosInstance.post(`/api/teacher/courses/${courseId}/publish`);
    return response.data;
  },

  unpublishCourse: async (courseId: string) => {
    const response = await axiosInstance.post(`/api/teacher/courses/${courseId}/unpublish`);
    return response.data;
  },

  // Lessons
  createLesson: async (courseId: string, payload: LessonPayload) => {
    const response = await axiosInstance.post(`/api/teacher/courses/${courseId}/lessons`, payload);
    return response.data;
  },

  updateLesson: async (courseId: string, lessonId: string, payload: Partial<LessonPayload>) => {
    const response = await axiosInstance.patch(`/api/teacher/courses/${courseId}/lessons/${lessonId}`, payload);
    return response.data;
  },

  deleteLesson: async (courseId: string, lessonId: string) => {
    const response = await axiosInstance.delete(`/api/teacher/courses/${courseId}/lessons/${lessonId}`);
    return response.data;
  },

  uploadLessonContent: async (
    courseId: string,
    lessonId: string,
    file: File,
    onProgress?: (percent: number) => void,
  ) => {
    const formData = new FormData();
    formData.append("lessonId", lessonId);
    formData.append("file", file);
    const response = await axiosInstance.post(
      `/api/teacher/courses/${courseId}/lessons/upload`,
      formData,
      {
        timeout: 300000,
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
        onUploadProgress: (evt) => {
          if (evt.total && onProgress) {
            onProgress(Math.round((evt.loaded * 100) / evt.total));
          }
        },
      }
    );
    return response.data;
  },

  reorderLessons: async (courseId: string, lessonIds: string[]) => {
    const response = await axiosInstance.put(`/api/teacher/courses/${courseId}/lessons/reorder`, { lesson_ids: lessonIds });
    return response.data;
  },

  // Live Classes (Virtual Gubae)
  getLiveClasses: async () => {
    const response = await axiosInstance.get<PaginatedResponse<LiveClass>>('/api/teacher/live-classes');
    return response.data;
  },

  createLiveClass: async (payload: LiveClassPayload) => {
    const response = await axiosInstance.post('/api/teacher/live-classes', payload);
    return response.data;
  },

  getLiveClassJoinToken: async (sessionId: string) => {
    const response = await axiosInstance.get<TeacherJoinToken>(`/api/teacher/live-classes/${sessionId}/join-token`);
    return response.data;
  },

  // Analytics
  getAnalytics: async () => {
    const response = await axiosInstance.get<TeacherAnalytics>('/api/teacher/analytics');
    return response.data;
  },

  // Students
  getStudents: async () => {
    const response = await axiosInstance.get<Student[]>('/api/teacher/students');
    return response.data;
  },

  // Notifications
  getNotifications: async () => {
    const response = await axiosInstance.get<TeacherNotification[]>('/api/teacher/notifications');
    return response.data;
  },

  getUnreadNotificationCount: async () => {
    const response = await axiosInstance.get<{ count: number }>('/api/teacher/notifications/unread-count');
    return response.data;
  },

  markNotificationRead: async (id: string) => {
    const response = await axiosInstance.post(`/api/teacher/notifications/${id}/read`);
    return response.data;
  },

  markAllNotificationsRead: async () => {
    const response = await axiosInstance.post('/api/teacher/notifications/read-all');
    return response.data;
  },

  // Settings
  getSettings: async () => {
    const response = await axiosInstance.get<TeacherSettings>('/api/teacher/settings');
    return response.data;
  },

  updateSettings: async (settings: Partial<TeacherSettings>) => {
    const response = await axiosInstance.patch<TeacherSettings>('/api/teacher/settings', settings);
    return response.data;
  },

  // Assignments
  getAssignments: async () => {
    const response = await axiosInstance.get<TeacherAssignment[]>('/api/teacher/assignments');
    return response.data;
  },

  getAssignmentSubmissions: async (courseId: string, assignmentId: string) => {
    const response = await axiosInstance.get<TeacherSubmission[]>(`/api/teacher/assignments/${courseId}/${assignmentId}/submissions`);
    return response.data;
  },

  gradeSubmission: async (courseId: string, assignmentId: string, submissionId: string, payload: { score: number; feedback?: string }) => {
    const response = await axiosInstance.post(`/api/teacher/assignments/${courseId}/${assignmentId}/submissions/${submissionId}/grade`, payload);
    return response.data;
  },

  // Quizzes
  getQuizzes: async () => {
    const response = await axiosInstance.get<TeacherQuiz[]>('/api/teacher/quizzes');
    return response.data;
  },

  createQuiz: async (courseId: string, payload: TeacherQuizPayload) => {
    const response = await axiosInstance.post(`/api/teacher/quizzes/${courseId}`, payload);
    return response.data;
  },

  updateQuiz: async (courseId: string, quizId: string, payload: Partial<TeacherQuizPayload>) => {
    const response = await axiosInstance.patch(`/api/teacher/quizzes/${courseId}/${quizId}`, payload);
    return response.data;
  },

  deleteQuiz: async (courseId: string, quizId: string) => {
    const response = await axiosInstance.delete(`/api/teacher/quizzes/${courseId}/${quizId}`);
    return response.data;
  },

  publishQuiz: async (courseId: string, quizId: string) => {
    const response = await axiosInstance.post(`/api/teacher/quizzes/${courseId}/${quizId}/publish`);
    return response.data;
  },

  unpublishQuiz: async (courseId: string, quizId: string) => {
    const response = await axiosInstance.post(`/api/teacher/quizzes/${courseId}/${quizId}/unpublish`);
    return response.data;
  },

  getQuizAttempts: async (courseId: string, quizId: string) => {
    const response = await axiosInstance.get<PaginatedResponse<TeacherAttempt>>(`/api/teacher/quizzes/${courseId}/${quizId}/attempts`);
    return response.data;
  },

  // Reports
  getReports: async () => {
    const response = await axiosInstance.get<TeacherAnalytics>('/api/teacher/reports');
    return response.data;
  },

  // Progress Insights
  getProgressInsights: async () => {
    const response = await axiosInstance.get<ProgressInsight[]>('/api/teacher/progress-insights');
    return response.data;
  },

  refreshProgressInsights: async (courseId: string, studentId?: string) => {
    const response = await axiosInstance.post<ProgressInsight[]>('/api/teacher/progress-insights/refresh', {
      course: courseId,
      ...(studentId ? { student: studentId } : {}),
    });
    return response.data;
  },

  // Cohorts
  getCohorts: async () => {
    const response = await axiosInstance.get<PaginatedResponse<Cohort>>('/api/teacher/cohorts');
    return response.data;
  },

  createCohort: async (payload: CohortPayload) => {
    const response = await axiosInstance.post<Cohort>('/api/teacher/cohorts', payload);
    return response.data;
  },

  updateCohort: async (cohortId: string, payload: Partial<CohortPayload>) => {
    const response = await axiosInstance.patch<Cohort>(`/api/teacher/cohorts/${cohortId}`, payload);
    return response.data;
  },

  deleteCohort: async (cohortId: string) => {
    const response = await axiosInstance.delete(`/api/teacher/cohorts/${cohortId}`);
    return response.data;
  },

  cancelCohort: async (cohortId: string, reason?: string) => {
    const response = await axiosInstance.post(`/api/teacher/cohorts/${cohortId}/cancel`, { reason });
    return response.data;
  },

  getCohortEnrollments: async (cohortId: string) => {
    const response = await axiosInstance.get<CohortEnrollment[]>(`/api/teacher/cohorts/${cohortId}/enrollments`);
    return response.data;
  },

  // Certificates
  getCertificates: async () => {
    const response = await axiosInstance.get<Certificate[]>('/api/teacher/certificates');
    return response.data;
  },

  generateCertificate: async (studentId: string, courseId: string) => {
    const response = await axiosInstance.post<Certificate>('/api/teacher/certificates/generate', {
      student_id: studentId,
      course_id: courseId,
    });
    return response.data;
  },

  revokeCertificate: async (certificateId: string, reason?: string) => {
    const response = await axiosInstance.post(`/api/teacher/certificates/${certificateId}/revoke`, {
      reason: reason || 'No reason provided',
    });
    return response.data;
  },

  // Moderation
  getModerationQueue: async () => {
    const response = await axiosInstance.get<ModerationItem[]>('/api/teacher/moderation');
    return response.data;
  },

  submitForModeration: async (payload: ModerationPayload) => {
    const response = await axiosInstance.post<ModerationItem>('/api/teacher/moderation', payload);
    return response.data;
  },

  reviewModerationItem: async (itemId: string, status: "approved" | "rejected", reviewNotes?: string) => {
    const response = await axiosInstance.post(`/api/teacher/moderation/${itemId}/review`, {
      status,
      review_notes: reviewNotes || '',
    });
    return response.data;
  },

  // Audio Feedback
  getAudioAssignments: async () => {
    const response = await axiosInstance.get<AudioAssignment[]>('/api/teacher/audio/assignments');
    return response.data;
  },

  getAudioSubmissions: async () => {
    const response = await axiosInstance.get<AudioSubmission[]>('/api/teacher/audio/submissions');
    return response.data;
  },

  getAudioFeedback: async () => {
    const response = await axiosInstance.get<AudioFeedback[]>('/api/teacher/audio/feedback');
    return response.data;
  },

  createAudioFeedback: async (payload: { submission: string; grade?: number; notes?: string; feedback_audio_file?: File }) => {
    const formData = new FormData();
    if (payload.submission) formData.append('submission', payload.submission);
    if (payload.grade !== undefined) formData.append('grade', String(payload.grade));
    if (payload.notes) formData.append('notes', payload.notes);
    if (payload.feedback_audio_file) formData.append('feedback_audio_file', payload.feedback_audio_file);
    const response = await axiosInstance.post<AudioFeedback>('/api/teacher/audio/feedback', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Fees
  getCourseFees: async (courseId: string) => {
    const response = await axiosInstance.get<FeeSchedule[]>(`/api/teacher/fees/${courseId}`);
    return response.data;
  },

  createFee: async (courseId: string, payload: FeePayload) => {
    const response = await axiosInstance.post<FeeSchedule>(`/api/teacher/fees/${courseId}`, payload);
    return response.data;
  },

  updateFee: async (courseId: string, feeId: string, payload: Partial<FeePayload>) => {
    const response = await axiosInstance.patch<FeeSchedule>(`/api/teacher/fees/${courseId}/${feeId}`, payload);
    return response.data;
  },

  deleteFee: async (courseId: string, feeId: string) => {
    const response = await axiosInstance.delete(`/api/teacher/fees/${courseId}/${feeId}`);
    return response.data;
  },

  // Messaging
  getConversations: async () => {
    const response = await axiosInstance.get<MessagingConversation[]>('/api/teacher/messaging');
    return response.data;
  },

  createConversation: async (participantIds: string[]) => {
    const response = await axiosInstance.post<MessagingConversation>('/api/teacher/messaging', {
      participant_ids: participantIds,
    });
    return response.data;
  },

  getMessages: async (conversationId: string, limit = 50, offset = 0) => {
    const response = await axiosInstance.get<MessagingMessage[]>(
      `/api/teacher/messaging/${conversationId}/messages`,
      { params: { limit, offset } }
    );
    return response.data;
  },

  sendMessage: async (conversationId: string, content: string) => {
    const response = await axiosInstance.post<MessagingMessage>(
      `/api/teacher/messaging/${conversationId}/messages`,
      { content, message_type: "text" }
    );
    return response.data;
  },

  markAsRead: async (conversationId: string) => {
    const response = await axiosInstance.patch(`/api/teacher/messaging/${conversationId}/read`);
    return response.data;
  },

  getContacts: async () => {
    const response = await axiosInstance.get<MessagingContact[]>('/api/teacher/messaging/contacts');
    return response.data;
  },

  // AI Assistant
  getAiDocuments: async () => {
    const response = await axiosInstance.get<AiDocument[]>('/api/teacher/ai/documents');
    return response.data;
  },

  uploadAiDocument: async (payload: { title: string; author?: string; language?: string; is_active?: boolean; file: File }) => {
    const formData = new FormData();
    if (payload.title) formData.append('title', payload.title);
    if (payload.author) formData.append('author', payload.author);
    if (payload.language) formData.append('language', payload.language);
    if (payload.is_active !== undefined) formData.append('is_active', String(payload.is_active));
    if (payload.file) formData.append('file', payload.file);
    const response = await axiosInstance.post<AiDocument>('/api/teacher/ai/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  updateAiDocument: async (documentId: string, payload: AiDocumentPayload) => {
    const response = await axiosInstance.patch<AiDocument>(`/api/teacher/ai/documents/${documentId}`, payload);
    return response.data;
  },

  deleteAiDocument: async (documentId: string) => {
    const response = await axiosInstance.delete(`/api/teacher/ai/documents/${documentId}`);
    return response.data;
  },

  getAiChatHistory: async () => {
    const response = await axiosInstance.get<AiConversation[]>('/api/teacher/ai/chat');
    return response.data;
  },

  sendAiMessage: async (payload: { message: string; conversationId?: string | null; agentType?: AiAgentType }) => {
    const response = await axiosInstance.post<AiChatReply>('/api/teacher/ai/chat/message', {
      message: payload.message,
      ...(payload.conversationId ? { conversationId: payload.conversationId } : {}),
      ...(payload.agentType ? { agentType: payload.agentType } : {}),
    });
    return response.data;
  },

  generateAiAudio: async (messageId: string) => {
    const response = await axiosInstance.post<{ audioUrl: string }>(
      `/api/teacher/ai/chat/messages/${messageId}/generate-audio`
    );
    return response.data;
  },

  deleteAiConversation: async (conversationId: string) => {
    await axiosInstance.delete(`/api/teacher/ai/chat/${conversationId}`);
  },

  generateAiQuiz: async (lessonId: string, topic: string) => {
    const response = await axiosInstance.post<AiQuizResult>('/api/teacher/ai/blueprints/generate-quiz', {
      lesson_id: lessonId,
      topic,
    });
    return response.data;
  },
};
