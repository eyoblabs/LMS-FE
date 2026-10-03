export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role?: string;
  isEmailVerified?: boolean;
  interests?: string[];
  learningGoals?: string[];
  dailyTarget?: number;
  isOnboardingComplete?: boolean;
  isApprovedTeacher?: boolean;
  teacherApprovalRequestedAt?: string | null;
  isAiApproved?: boolean;
  aiAccessRequestedAt?: string | null;
  avatar?: string;
  avatarUrl?: string;
  bio?: string;
  baptismalName?: string;
  ordinationTitle?: string;
  subjectsTaught?: string[];
  weeklyAvailability?: string[];
  languagePreference?: string;
  language_preference?: string;
}

export type OtpStatus = "idle" | "pending" | "verified" | "failed";

export interface AuthResponse {
  token?: string;
  user?: User;
  message?: string;
}

export interface RegisterPayload {
  email: string;
  password?: string;
  name?: string;
  role?: string;
  phone?: string;
}

export interface LoginPayload {
  identifier?: string;
  email?: string;
  password?: string;
}
