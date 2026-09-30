import axiosInstance from '@/lib/axios'
import { extractErrorMessage } from '@/lib/utils'
import type { User } from '@/stores/types'
import type { ProfileUpdateData, AuthSliceSet, AuthSliceGet } from './types'
import { normalizeUser } from './userNormalizer'

export const createProfileSlice = (set: AuthSliceSet, get: AuthSliceGet) => ({
  fetchCurrentUser: async () => {
    if (!get().initialized) {
      set({ isLoading: true })
    }
    try {
      const res = await axiosInstance.get('/api/auth/profile', {
        validateStatus: (status) => status === 200 || status === 401,
      })

      if (res.status === 401) {
        set({ user: null, isAuthenticated: false, isLoading: false, initialized: true })
        return
      }

      const payload = res.data?.user ?? res.data
      const user: User = normalizeUser(payload)

      set((state) => {
        const avatarUrl = user.avatarUrl || user.avatar || state.user?.avatarUrl || state.user?.avatar
        return {
          user: {
            ...user,
            avatar: avatarUrl,
            avatarUrl,
          },
          isAuthenticated: true,
          isLoading: false,
          initialized: true,
        }
      })
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false, initialized: true })
    }
  },

  updateProfile: async (data: ProfileUpdateData) => {
    set({ error: null, success: null })
    try {
      const bio = data.bio
      const ordinationTitle = data.ordinationTitle || data.ordination_title
      const subjectsTaught = data.subjectsTaught || data.subjects_taught
      const weeklyAvailability = data.weeklyAvailability || data.weekly_availability
      const firstName = data.firstName ?? data.first_name
      const lastName = data.lastName ?? data.last_name

      const currentPrefs = ((get().user as unknown as { preferences?: Record<string, unknown> })?.preferences) || {}
      const preferences = {
        ...currentPrefs,
        ...(data.preferences || {}),
        ...(bio !== undefined ? { bio } : {}),
        ...(ordinationTitle !== undefined ? { ordination_title: ordinationTitle } : {}),
        ...(subjectsTaught !== undefined ? { subjects_taught: subjectsTaught } : {}),
        ...(weeklyAvailability !== undefined ? { weekly_availability: weeklyAvailability } : {}),
      }

      const payload: Record<string, unknown> = {
        ...data,
        preferences,
      }
      if (firstName !== undefined) {
        payload.first_name = firstName
        payload.firstName = firstName
      }
      if (lastName !== undefined) {
        payload.last_name = lastName
        payload.lastName = lastName
      }
      if (data.phone !== undefined) {
        payload.phone = typeof data.phone === 'string' && data.phone.trim() ? data.phone.trim() : null
      }
      if (data.languagePreference !== undefined) {
        payload.language_preference = data.languagePreference
        payload.languagePreference = data.languagePreference
      } else if (data.language_preference !== undefined) {
        payload.language_preference = data.language_preference
        payload.languagePreference = data.language_preference
      }

      if (subjectsTaught && (!payload.interests || (Array.isArray(payload.interests) && payload.interests.length === 0))) {
        payload.interests = subjectsTaught
      }

      const res = await axiosInstance.patch('/api/auth/profile', payload)
      const updatedUser = normalizeUser(res.data?.user ?? res.data)
      const fallbackName = [firstName, lastName].filter(Boolean).join(' ')
      set((state) => ({
        user: {
          ...state.user,
          ...updatedUser,
          name:
            updatedUser.name && updatedUser.name !== 'User'
              ? updatedUser.name
              : fallbackName || state.user?.name || 'User',
          bio: bio !== undefined ? bio : updatedUser.bio ?? state.user?.bio,
          ordinationTitle:
            ordinationTitle !== undefined ? ordinationTitle : updatedUser.ordinationTitle ?? state.user?.ordinationTitle,
          subjectsTaught:
            subjectsTaught !== undefined ? subjectsTaught : updatedUser.subjectsTaught ?? state.user?.subjectsTaught,
          weeklyAvailability:
            weeklyAvailability !== undefined
              ? weeklyAvailability
              : updatedUser.weeklyAvailability ?? state.user?.weeklyAvailability,
        },
        success: 'Profile updated successfully!',
      }))
    } catch (err) {
      set({ error: extractErrorMessage(err, 'Failed to update profile') })
      throw err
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
            isAiApproved: data.isAiApproved ?? state.user.isAiApproved ?? false,
            aiAccessRequestedAt: data.aiAccessRequestedAt ?? state.user.aiAccessRequestedAt ?? null,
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
            teacherApprovalRequestedAt:
              data.teacherApprovalRequestedAt ?? state.user.teacherApprovalRequestedAt ?? null,
          }
          : state.user,
      }))
      return data
    } catch (err) {
      set({ error: extractErrorMessage(err, 'Failed to request teacher approval') })
      throw err
    }
  },

  uploadAvatar: async (file: File) => {
    set({ isLoading: true, error: null })
    try {
      const formData = new FormData()
      formData.append('avatar', file)
      formData.append('image', file)
      const res = await axiosInstance.post('/api/teacher/profile/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      const avatarUrl = res.data?.avatarUrl || res.data?.avatar || res.data?.url || ''
      if (avatarUrl) {
        set((state) => ({
          user: state.user ? { ...state.user, avatar: avatarUrl, avatarUrl } : null,
        }))
      }
      return avatarUrl
    } catch (err) {
      set({ error: extractErrorMessage(err, 'Failed to upload avatar') })
      throw err
    } finally {
      set({ isLoading: false })
    }
  },
})
