export interface AdminStudentUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name?: string;
  role: string;
  roleDisplay?: string;
  isActive: boolean;
  phone: string | null;
  languagePreference: string;
  profilePicture: string | null;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  interests?: string[];
  learningGoals?: string[];
  dailyTarget?: number;
  isOnboardingComplete?: boolean;
  referralSource?: string;
}

export interface AdminStudentsPaginatedResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: AdminStudentUser[];
}
