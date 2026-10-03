import axiosInstance from '@/lib/axios'
import { extractErrorMessage } from '@/lib/utils'
import type { AuthSliceSet, AuthSliceGet } from './types'

let countdownInterval: NodeJS.Timeout | null = null

export const createOtpPasswordSlice = (set: AuthSliceSet, get: AuthSliceGet) => ({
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

  verifyPasswordResetOtp: async ({ email, otp }: { email: string; otp: string }) => {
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

  confirmPasswordReset: async ({
    resetToken,
    email,
    otp,
    password,
    confirmPassword,
  }: {
    resetToken?: string
    email?: string
    otp?: string
    password: string
    confirmPassword: string
  }) => {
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
    if (countdownInterval) {
      clearInterval(countdownInterval)
      countdownInterval = null
    }
    set({ otpCountdown: seconds })
    countdownInterval = setInterval(() => {
      set((state) => {
        if (state.otpCountdown <= 1) {
          if (countdownInterval) {
            clearInterval(countdownInterval)
            countdownInterval = null
          }
          return { otpCountdown: 0 }
        }
        return { otpCountdown: state.otpCountdown - 1 }
      })
    }, 1000)
  },

  changePassword: async ({ oldPassword, newPassword }: { oldPassword: string; newPassword: string }) => {
    set({ isLoading: true, error: null, success: null })
    try {
      const res = await axiosInstance.post('/api/auth/change-password', {
        oldPassword,
        newPassword,
      })
      if (res.status >= 200 && res.status < 300) {
        set({ success: 'Password changed successfully!' })
        return { success: true }
      }
      const errMsg = (res.data as { error?: string })?.error || 'Failed to update password'
      set({ error: errMsg })
      return { success: false, error: errMsg }
    } catch (err: unknown) {
      const errMsg = extractErrorMessage(err, 'Incorrect current password or server error')
      set({ error: errMsg })
      return { success: false, error: errMsg }
    } finally {
      set({ isLoading: false })
    }
  },
})
