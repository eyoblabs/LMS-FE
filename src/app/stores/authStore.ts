'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import axiosInstance from '@/lib/axios'
import type { User } from './types'

const normalizeUser = (payload: any): User => ({
  id: String(payload?.id ?? payload?.user_id ?? ''),
  name: payload?.first_name || payload?.name || payload?.email || 'User',
  email: payload?.email,
  role: payload?.role,
  isEmailVerified: payload?.is_email_verified,
})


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
  startCountdown: (seconds: number) => void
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
        const res = await axiosInstance.get('/api/auth/profile', {
          validateStatus: (status) => status === 200 || status === 401
        })

        if (res.status === 401) {
          set({ user: null, isAuthenticated: false, isLoading: false })
          return
        }

        const payload = res.data?.user ?? res.data
        const user: User = normalizeUser(payload)
        set({ user, isAuthenticated: true, isLoading: false })
      } catch {
        set({ user: null, isAuthenticated: false, isLoading: false })
      }
    },

    register: async ({ name, email, password }) => {
      set({ isLoading: true, error: null, success: null })
      try {
        await axiosInstance.post('/api/auth/signup', {
          name,
          email,
          password,
          password_confirm: password,
          first_name: name.split(' ')[0] || '',
          last_name: name.split(' ').slice(1).join(' ') || '',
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
        const res = await axiosInstance.post('/api/auth/login', { email, password })
        const user = normalizeUser(res.data?.user ?? {})
        set({ user, isAuthenticated: true, isLoading: false })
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
  })),
)
