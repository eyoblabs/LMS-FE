export interface AdminTeacherUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name?: string;
  role: string;
  roleDisplay?: string;
  isActive: boolean;
  isApprovedTeacher: boolean;
  teacherApprovalRequestedAt?: string | null;
  isAiApproved?: boolean;
  aiAccessRequestedAt?: string | null;
  phone: string | null;
  languagePreference: string;
  profilePicture: string | null;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  bio?: string;
  ordinationTitle?: string;
  subjectsTaught?: string[];
  weeklyAvailability?: string[];
  isOnboardingComplete?: boolean;
}

export interface AdminTeachersPaginatedResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: AdminTeacherUser[];
}
