export interface AdminGemgamiUser {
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
  bio?: string;
  interests?: string[];
  ordinationTitle?: string;
  assignedReviewsCount?: number;
}

export interface AdminGemgamiPaginatedResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: AdminGemgamiUser[];
}
