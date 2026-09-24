export interface AdminPortalUser {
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
  isStaff?: boolean;
  isSuperuser?: boolean;
}

export interface AdminAdminsPaginatedResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: AdminPortalUser[];
}
