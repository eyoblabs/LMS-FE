export interface User {
  id: string;
  name: string;
  email?: string;
  role?: string;
  isEmailVerified?: boolean;
  interests?: string[];
  learningGoal?: string;
  dailyTarget?: number;
  isOnboardingComplete?: boolean;
}
