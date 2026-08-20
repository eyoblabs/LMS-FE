export interface User {
  id: string;
  name: string;
  email?: string;
  role?: string;
  isEmailVerified?: boolean;
  interests?: string[];
  learningGoals?: string[];
  dailyTarget?: number;
  isOnboardingComplete?: boolean;
}
