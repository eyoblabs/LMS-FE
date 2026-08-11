'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import axiosInstance from '@/lib/axios'
import type { User } from '../types/types'

const normalizeUser = (payload: any): User => {
  const profile = payload?.user ?? payload
  console.log('[normalizeUser] Input payload:', profile)
  
  // Check both snake_case (backend) and camelCase (proxy response)
  const isOnboardingComplete = profile?.isOnboardingComplete ?? profile?.is_onboarding_complete ?? false
  console.log('[normalizeUser] isOnboardingComplete:', isOnboardingComplete)
  
  return {
    id: String(profile?.id ?? profile?.user_id ?? payload?.id ?? ''),
    name: [profile?.first_name, profile?.lastName, profile?.last_name].filter(Boolean).join(' ') || profile?.name || profile?.email || 'User',
    email: profile?.email ?? payload?.email,
    role: profile?.role ?? profile?.user_role ?? profile?.user_type,
    isEmailVerified: profile?.isEmailVerified ?? profile?.is_email_verified,
    interests: profile?.interests || [],
    learningGoals: (profile?.learningGoals ?? profile?.learning_goals) || [],
    dailyTarget: (profile?.dailyTarget ?? profile?.daily_target) || 30,
    isOnboardingComplete,
  }
}


interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error?: string | null
  success?: string | null

  // OTP states
  otpStatus: 'idle' | 'pending' | 'verified' | 'failed'
  otpCountdown: number

  // Auth actions
  register: (data: { name: string; email: string; password: string }) => Promise<void>
  login: (data: { email: string; password: string }) => Promise<void>
  loginWithGoogle: (idToken: string) => Promise<void>
  logout: () => Promise<void>
  fetchCurrentUser: () => Promise<void>
  clearError: () => void
  verifyOtp: (email: string, otp: string) => Promise<void>
  resendOtp: (email: string, name: string) => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  confirmPasswordReset: (data: { email: string; otp: string; password: string; confirmPassword: string }) => Promise<void>
  startCountdown: (seconds: number) => void
  updateProfile: (data: {
    first_name?: string;
    last_name?: string;
    interests?: string[];
    learning_goals?: string[];
    daily_target?: number;
    is_onboarding_complete?: boolean;
    role?: string;
  }) => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  devtools((set, get) => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    success: null,

    otpStatus: 'idle',
    otpCountdown: 0,

    clearError: () => set({ error: null, success: null }),

    fetchCurrentUser: async () => {
      set({ isLoading: true })
      try {
        console.log('[AuthStore] fetchCurrentUser: Starting fetch...')
        const res = await axiosInstance.get('/api/auth/profile', {
          validateStatus: (status) => status === 200 || status === 401
        })

        console.log('[AuthStore] fetchCurrentUser: Response status:', res.status)
        console.log('[AuthStore] fetchCurrentUser: Raw response:', res.data)

        if (res.status === 401) {
          console.log('[AuthStore] fetchCurrentUser: Unauthorized (401)')
          set({ user: null, isAuthenticated: false, isLoading: false })
          return
        }

        const payload = res.data?.user ?? res.data
        console.log('[AuthStore] fetchCurrentUser: Payload to normalize:', payload)
        const user: User = normalizeUser(payload)
        console.log('[AuthStore] fetchCurrentUser: Normalized user:', user)
        console.log('[AuthStore] fetchCurrentUser: Normalized isOnboardingComplete:', user.isOnboardingComplete)
        
        set({ user, isAuthenticated: true, isLoading: false })
        console.log('[AuthStore] fetchCurrentUser: State updated')
      } catch (error) {
        console.error('[AuthStore] fetchCurrentUser: Error:', error)
        set({ user: null, isAuthenticated: false, isLoading: false })
      }
    },

    register: async ({ name, email, password }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        const nameParts = name.trim().split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

        await axiosInstance.post('/api/auth/signup', {
          email,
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
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Registration failed' })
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
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Login failed' })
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
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Google login failed' })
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
      } catch (err: any) {
        set({
          otpStatus: 'failed',
          error: err?.response?.data?.error ?? 'OTP verification failed',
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
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Failed to resend OTP' })
      } finally {
        set({ isLoading: false })
      }
    },

    requestPasswordReset: async (email: string) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/forgot-password', { email })
        set({ success: 'If the email exists, a reset code has been sent.' })
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Failed to send reset code' })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },

    confirmPasswordReset: async ({ email, otp, password, confirmPassword }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/reset-password', {
          email,
          otp_code: otp,
          new_password: password,
          new_password_confirm: confirmPassword,
        })
        set({ success: 'Password reset successfully!' })
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Password reset failed' })
        throw err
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
        console.log('[AuthStore] About to PATCH /api/auth/profile with data:', JSON.stringify(data, null, 2))
        const res = await axiosInstance.patch('/api/auth/profile', data)
        console.log('[AuthStore] PATCH /api/auth/profile raw response:', res.data)
        console.log('[AuthStore] Full response object:', JSON.stringify(res.data, null, 2))
        const updatedUser = normalizeUser(res.data?.user ?? res.data)
        console.log('[AuthStore] Normalized user from PATCH:', updatedUser)
        console.log('[AuthStore] Is onboarding complete in response?', updatedUser.isOnboardingComplete)
        set((state) => ({
          user: { ...state.user, ...updatedUser },
          success: 'Profile updated successfully!',
        }))
      } catch (err: any) {
        set({ error: err?.response?.data?.error ?? 'Failed to update profile' })
        throw err
      } finally {
        set({ isLoading: false })
      }
    },
  })),
)
