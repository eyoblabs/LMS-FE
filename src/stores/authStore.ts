'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { AuthState } from './auth/types'
import { createAuthSlice } from './auth/authSlice'
import { createProfileSlice } from './auth/profileSlice'
import { createOtpPasswordSlice } from './auth/otpPasswordSlice'

export * from './auth/types'
export { normalizeUser, getProfileImage } from './auth/userNormalizer'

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

    ...createAuthSlice(set, get),
    ...createProfileSlice(set, get),
    ...createOtpPasswordSlice(set, get),
  })),
)
