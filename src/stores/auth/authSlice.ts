import axiosInstance from '@/lib/axios'
import { extractErrorMessage, normalizeEthiopianPhone } from '@/lib/utils'
import type { AuthSliceSet, AuthSliceGet } from './types'
import { normalizeUser } from './userNormalizer'
import { setLastAuth } from '@/lib/auth/lastAuthMethod'

export const createAuthSlice = (set: AuthSliceSet, get: AuthSliceGet) => ({
  register: async ({
    name,
    email,
    phone,
    password,
  }: {
    name: string
    email: string
    phone?: string
    password: string
  }) => {
    set({ isLoading: true, error: null, success: null })
    try {
      const nameParts = name.trim().split(' ')
      const firstName = nameParts[0] || ''
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : ''
      const activeLang =
        (typeof window !== 'undefined' ? window.localStorage.getItem('gubaye_lang') : null) || 'en'

      await axiosInstance.post('/api/auth/signup', {
        email,
        phone,
        first_name: firstName,
        last_name: lastName,
        password,
        password_confirm: password,
        role: 'student',
        language_preference: activeLang === 'am' ? 'am' : 'en',
      })

      setLastAuth('email', email)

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

  login: async ({ email, password }: { email: string; password: string }) => {
    set({ isLoading: true, error: null, success: null })
    try {
      await axiosInstance.post('/api/auth/login', { email, password })
      setLastAuth('email', email)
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
      const res = await axiosInstance.post('/api/auth/google', { idToken })
      const googleUser = normalizeUser(res.data?.user ?? res.data)
      set((state) => ({
        user: state.user
          ? {
              ...state.user,
              ...googleUser,
              avatar: googleUser.avatar || googleUser.avatarUrl || state.user.avatar,
              avatarUrl: googleUser.avatarUrl || googleUser.avatar || state.user.avatarUrl,
            }
          : googleUser,
      }))
      await get().fetchCurrentUser()
      setLastAuth('google')
    } catch (err) {
      set({ error: extractErrorMessage(err, 'Google login failed') })
      throw err
    } finally {
      set({ isLoading: false })
    }
  },

  sendPhoneOtp: async (phone: string, isSignup = false, name = '') => {
    set({ isLoading: true, error: null, success: null })
    try {
      const normalizedPhone = normalizeEthiopianPhone(phone)
      await axiosInstance.post('/api/auth/phone/send', {
        phone: normalizedPhone,
        is_signup: isSignup,
        name: name ? name.trim() : undefined,
      })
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
      setLastAuth('phone', normalizedPhone)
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
})
