import type { User, ApiUserPayload } from '@/stores/types'

export const getProfileImage = (profile?: ApiUserPayload) => {
  const raw =
    profile?.profilePicture ||
    profile?.profile_picture ||
    profile?.picture ||
    profile?.imageUrl ||
    profile?.image_url ||
    profile?.avatarUrl ||
    profile?.avatar_url ||
    profile?.avatar

  if (!raw) return undefined
  if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:')) {
    return raw
  }
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000'
  return `${backendBase.replace(/\/$/, '')}/${raw.replace(/^\//, '')}`
}

export const normalizeUser = (payload: unknown): User => {
  const profile = (payload as ApiUserPayload | undefined)?.user ?? (payload as ApiUserPayload | undefined)

  // Check both snake_case (backend) and camelCase (proxy response)
  const isOnboardingComplete = profile?.isOnboardingComplete ?? profile?.is_onboarding_complete ?? false
  const prefs = (profile?.preferences as Record<string, unknown> | undefined) || {}

  const bio = profile?.bio ?? (prefs.bio as string | undefined)
  const ordinationTitle =
    profile?.ordinationTitle ??
    profile?.ordination_title ??
    profile?.title ??
    (prefs.ordination_title as string | undefined) ??
    (prefs.ordinationTitle as string | undefined)

  const subjectsTaught =
    profile?.subjectsTaught ??
    profile?.subjects_taught ??
    (prefs.subjects_taught as string[] | undefined) ??
    (prefs.subjectsTaught as string[] | undefined) ??
    (Array.isArray(profile?.interests) && profile.interests.length > 0 ? profile.interests : undefined)

  const weeklyAvailability =
    profile?.weeklyAvailability ??
    profile?.weekly_availability ??
    (prefs.weekly_availability as string[] | undefined) ??
    (prefs.weeklyAvailability as string[] | undefined)

  const firstName = profile?.firstName ?? profile?.first_name ?? ''
  const lastName = profile?.lastName ?? profile?.last_name ?? ''
  const parsedName = [firstName, lastName].filter(Boolean).join(' ')

  return {
    id: String(profile?.id ?? profile?.user_id ?? ''),
    name:
      parsedName ||
      profile?.name ||
      profile?.email ||
      'User',
    email: profile?.email,
    phone: profile?.phone,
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
    avatar: getProfileImage(profile),
    avatarUrl: getProfileImage(profile),
    bio,
    ordinationTitle,
    subjectsTaught,
    weeklyAvailability,
    languagePreference: profile?.languagePreference || profile?.language_preference || undefined,
  }
}
