'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import axiosInstance from '@/lib/axios'
import { extractErrorMessage, normalizeEthiopianPhone } from '@/lib/utils'
import type { User, ApiUserPayload } from '@/stores/types'

const normalizeUser = (payload: unknown): User => {
  const profile = (payload as ApiUserPayload | undefined)?.user ?? (payload as ApiUserPayload | undefined)

  // Check both snake_case (backend) and camelCase (proxy response)
  const isOnboardingComplete = profile?.isOnboardingComplete ?? profile?.is_onboarding_complete ?? false

  return {
    id: String(profile?.id ?? profile?.user_id ?? ''),
    name: [profile?.first_name, profile?.lastName, profile?.last_name].filter(Boolean).join(' ') || profile?.name || profile?.email || 'User',
    email: profile?.email,
    role: profile?.role ?? profile?.user_role ?? profile?.user_type,
    isEmailVerified: profile?.isEmailVerified ?? profile?.is_email_verified,
    interests: profile?.interests || [],
    learningGoals: (profile?.learningGoals ?? profile?.learning_goals) || [],
    dailyTarget: (profile?.dailyTarget ?? profile?.daily_target) || 30,
    isOnboardingComplete,
    isApprovedTeacher: profile?.isApprovedTeacher ?? profile?.is_approved_teacher ?? false,
    teacherApprovalRequestedAt: profile?.teacherApprovalRequestedAt ?? profile?.teacher_approval_requested_at ?? null,
    isAiApproved: profile?.isAiApproved ?? profile?.is_ai_approved ?? false,
    aiAccessRequestedAt: profile?.aiAccessRequestedAt ?? profile?.ai_access_requested_at ?? null,
  }
}


interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  /** True once the initial profile fetch has resolved (success, 401, or error). */
  initialized: boolean
  error?: string | null
  success?: string | null

  // OTP states
  otpStatus: 'idle' | 'pending' | 'verified' | 'failed'
  otpCountdown: number

  // Auth actions
  register: (data: { name: string; email: string; phone?: string; password: string }) => Promise<void>
  login: (data: { email: string; password: string }) => Promise<void>
  loginWithGoogle: (idToken: string) => Promise<void>
  sendPhoneOtp: (phone: string, password?: string) => Promise<void>
  verifyPhoneOtp: (phone: string, otp: string) => Promise<void>
  logout: () => Promise<void>
  fetchCurrentUser: () => Promise<void>
  clearError: () => void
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
  updateProfile: (data: {
    first_name?: string;
    last_name?: string;
    interests?: string[];
    learning_goals?: string[];
    daily_target?: number;
    is_onboarding_complete?: boolean;
    role?: string;
  }) => Promise<void>
  requestAiAccess: () => Promise<{ isAiApproved?: boolean; aiAccessRequestedAt?: string | null }>
  requestTeacherApproval: () => Promise<{ isApprovedTeacher?: boolean; teacherApprovalRequestedAt?: string | null }>
}

export const useAuthStore = create<AuthState>()(
  devtools((set, get) => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    initialized: false,
    error: null,
    success: null,

    otpStatus: 'idle',
    otpCountdown: 0,

    clearError: () => set({ error: null, success: null }),

    fetchCurrentUser: async () => {
      set({ isLoading: true })
      try {
        const res = await axiosInstance.get('/api/auth/profile', {
          validateStatus: (status) => status === 200 || status === 401
        })

        if (res.status === 401) {
          set({ user: null, isAuthenticated: false, isLoading: false, initialized: true })
          return
        }

        const payload = res.data?.user ?? res.data
        const user: User = normalizeUser(payload)

        set({ user, isAuthenticated: true, isLoading: false, initialized: true })
      } catch {
        set({ user: null, isAuthenticated: false, isLoading: false, initialized: true })
      }
    },

    register: async ({ name, email, phone, password }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        const nameParts = name.trim().split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

        await axiosInstance.post('/api/auth/signup', {
          email,
          phone,
          first_name: firstName,
          last_name: lastName,
          password,
          password_confirm: password,
          role: 'student',
          language_preference: 'am',
        })

        set({
          success: 'Registration successful, please verify your email.',
          otpStatus: 'idle',
        })
        get().startCountdown(60)
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Registration failed') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    login: async ({ email, password }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/login', { email, password })
        await get().fetchCurrentUser()
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Invalid credentials') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    loginWithGoogle: async (idToken: string) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/google', { idToken })
        await get().fetchCurrentUser()
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Google login failed') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    sendPhoneOtp: async (phone: string, password?: string) => {
      set({ isLoading: true, error: null, success: null })
      try {
        const normalizedPhone = normalizeEthiopianPhone(phone)
        await axiosInstance.post('/api/auth/phone/send', { phone: normalizedPhone, password: password || '' })
        set({ success: 'OTP sent successfully.' })
        get().startCountdown(60)
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Failed to send OTP') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    verifyPhoneOtp: async (phone: string, otp: string) => {
      set({ isLoading: true, error: null, success: null })
      try {
        const normalizedPhone = normalizeEthiopianPhone(phone)
        await axiosInstance.post('/api/auth/phone/verify', { phone: normalizedPhone, otp_code: otp })
        await get().fetchCurrentUser()
      } catch (err) {
        set({ error: extractErrorMessage(err, 'OTP verification failed') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    logout: async () => {
      try {
        await axiosInstance.post('/api/auth/logout', { refresh: '' })
      } finally {
        set({
          user: null,
          isAuthenticated: false,
          error: null,
          success: null,
          otpStatus: 'idle',
          otpCountdown: 0,
        })
      }
    },

    verifyOtp: async (email: string, otp: string) => {
      set({ otpStatus: 'pending', isLoading: true, error: null, success: null })
      try {
        const res = await axiosInstance.post('/api/auth/verify-otp', {
          email,
          otp,
        })

        if (res.data.success) {
          set({
            otpStatus: 'verified',
            success: 'Email verified successfully!',
          })
          await get().fetchCurrentUser()
        } else {
          set({
            otpStatus: 'failed',
            error: res.data.error ?? 'Invalid OTP code',
          })
        }
      } catch (err) {
        set({
          otpStatus: 'failed',
          error: extractErrorMessage(err, 'OTP verification failed'),
        })
      } finally {
        set({ isLoading: false })
      }
    },

    resendOtp: async (email: string, name: string) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/resend-otp', { email, name })
        set({ success: 'OTP resent successfully. Check your email.' })
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Failed to resend OTP') })
      } finally {
        set({ isLoading: false })
      }
    },

    requestPasswordReset: async (email: string) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/forgot-password', { email })
        set({ success: 'If the email exists, a reset code has been sent.' })
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Failed to send reset code') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    verifyPasswordResetOtp: async ({ email, otp }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        const res = await axiosInstance.post('/api/auth/reset-password/verify', { email, otp })
        const resetToken = res.data?.resetToken ?? res.data?.reset_token
        if (!resetToken) {
          throw new Error('No reset token returned')
        }
        set({ success: 'Code verified. Set a new password.' })
        return { resetToken }
      } catch (err) {
        const msg = extractErrorMessage(err, 'Invalid or expired code.')
        set({ error: msg })
        throw new Error(msg)
      } finally {
        set({ isLoading: false })
      }
    },

    confirmPasswordReset: async ({ resetToken, email, otp, password, confirmPassword }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/reset-password', {
          reset_token: resetToken,
          email,
          otp_code: otp,
          new_password: password,
          new_password_confirm: confirmPassword,
        })
        set({ success: 'Password reset successfully!' })
      } catch (err) {
        const msg = extractErrorMessage(err, 'Password reset failed')
        set({ error: msg })
        throw new Error(msg)
      } finally {
        set({ isLoading: false })
      }
    },

    startCountdown: (seconds: number) => {
      set({ otpCountdown: seconds })
      const interval = setInterval(() => {
        set((state) => {
          if (state.otpCountdown <= 1) {
            clearInterval(interval)
            return { otpCountdown: 0 }
          }
          return { otpCountdown: state.otpCountdown - 1 }
        })
      }, 1000)
    },

    getWsToken: async (): Promise<string | null> => {
      try {
        const res = await axiosInstance.get<{ token: string }>('/api/auth/ws-token')
        return res.data?.token || null
      } catch {
        return null
      }
    },

    refreshSession: async (): Promise<void> => {
      try {
        await axiosInstance.post('/api/auth/refresh')
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Session refresh failed') })
        throw err
      }
    },

    updateProfile: async (data: {
      first_name?: string;
      last_name?: string;
      interests?: string[];
      learning_goals?: string[];
      daily_target?: number;
      is_onboarding_complete?: boolean;
      role?: string;
    }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        const res = await axiosInstance.patch('/api/auth/profile', data)
        const updatedUser = normalizeUser(res.data?.user ?? res.data)
        set((state) => ({
          user: { ...state.user, ...updatedUser },
          success: 'Profile updated successfully!',
        }))
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Failed to update profile') })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    requestAiAccess: async () => {
      set({ error: null })
      try {
        const res = await axiosInstance.post('/api/auth/ai-access/request', {})
        const data = res.data as { isAiApproved?: boolean; aiAccessRequestedAt?: string | null }
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                isAiApproved: data.isAiApproved ?? state.user.isAiApproved,
                aiAccessRequestedAt: data.aiAccessRequestedAt ?? state.user.aiAccessRequestedAt,
              }
            : state.user,
        }))
        return data
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Failed to request AI access') })
        throw err
      }
    },

    requestTeacherApproval: async () => {
      set({ error: null })
      try {
        const res = await axiosInstance.post('/api/auth/teacher-approval/request', {})
        const data = res.data as { isApprovedTeacher?: boolean; teacherApprovalRequestedAt?: string | null }
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                isApprovedTeacher: data.isApprovedTeacher ?? state.user.isApprovedTeacher ?? false,
                teacherApprovalRequestedAt: data.teacherApprovalRequestedAt ?? state.user.teacherApprovalRequestedAt ?? null,
              }
            : state.user,
        }))
        return data
      } catch (err) {
        set({ error: extractErrorMessage(err, 'Failed to request teacher approval') })
        throw err
      }
    },
  })),
)
