export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiResponse<T = unknown> {
  success?: boolean;
  message?: string;
  data?: T;
  error?: string;
  detail?: string;
}

export interface ApiUserPayload {
  id?: string;
  user_id?: string;
  first_name?: string;
  last_name?: string;
  lastName?: string;
  name?: string;
  email?: string;
  role?: string;
  user_role?: string;
  user_type?: string;
  is_email_verified?: boolean;
  isEmailVerified?: boolean;
  is_onboarding_complete?: boolean;
  isOnboardingComplete?: boolean;
  interests?: string[];
  learning_goals?: string[];
  learningGoals?: string[];
  daily_target?: number;
  dailyTarget?: number;
  user?: ApiUserPayload;
}
