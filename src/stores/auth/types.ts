import type { StateCreator } from 'zustand'
import type { User } from '@/stores/types'

export type OtpStatus = 'idle' | 'pending' | 'verified' | 'failed'

export type AuthSliceSet = Parameters<StateCreator<AuthState, [['zustand/devtools', never]]>>[0]
export type AuthSliceGet = Parameters<StateCreator<AuthState, [['zustand/devtools', never]]>>[1]


export interface ProfileUpdateData {
  email?: string
  first_name?: string
  firstName?: string
  last_name?: string
  lastName?: string
  phone?: string | null
  referral_source?: string
  interests?: string[]
  learning_goals?: string[]
  daily_target?: number
  is_onboarding_complete?: boolean
  role?: string
  bio?: string
  baptismal_name?: string
  baptismalName?: string
  ordination_title?: string
  ordinationTitle?: string
  subjects_taught?: string[]
  subjectsTaught?: string[]
  weekly_availability?: string[]
  weeklyAvailability?: string[]
  preferences?: Record<string, unknown>
  language_preference?: string
  languagePreference?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  /** True once the initial profile fetch has resolved (success, 401, or error). */
  initialized: boolean
  error?: string | null
  success?: string | null

  // OTP states
  otpStatus: OtpStatus
  otpCountdown: number

  clearError: () => void
  fetchCurrentUser: () => Promise<void>
  register: (data: { name: string; email: string; phone?: string; password: string }) => Promise<void>
  login: (data: { email: string; password: string }) => Promise<void>
  loginWithGoogle: (idToken: string) => Promise<void>
  sendPhoneOtp: (phone: string, isSignup?: boolean, name?: string) => Promise<void>
  verifyPhoneOtp: (phone: string, otp: string) => Promise<void>
  logout: () => Promise<void>
  verifyOtp: (email: string, otp: string) => Promise<void>
  resendOtp: (email: string, name: string) => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  verifyPasswordResetOtp: (data: { email: string; otp: string }) => Promise<{ resetToken: string }>
  confirmPasswordReset: (data: {
    resetToken?: string
    email?: string
    otp?: string
    password: string
    confirmPassword: string
  }) => Promise<void>
  startCountdown: (seconds: number) => void
  getWsToken: () => Promise<string | null>
  refreshSession: () => Promise<void>
  updateProfile: (data: ProfileUpdateData) => Promise<void>
  requestAiAccess: () => Promise<{ isAiApproved?: boolean; aiAccessRequestedAt?: string | null }>
  requestTeacherApproval: () => Promise<{ isApprovedTeacher?: boolean; teacherApprovalRequestedAt?: string | null }>
  uploadAvatar: (file: File) => Promise<string>
  changePassword: (data: { oldPassword: string; newPassword: string }) => Promise<{ success: boolean; error?: string }>
}
