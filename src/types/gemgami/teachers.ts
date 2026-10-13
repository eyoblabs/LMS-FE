export interface TeacherApplicant {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  ordinationTitle?: string | null;
  teacherApprovalRequestedAt?: string | null;
  isApprovedTeacher: boolean;
}

export interface RawTeacherApplicant {
  id: string;
  name?: string;
  email: string;
  phone?: string | null;
  avatar_url?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  ordination_title?: string | null;
  ordinationTitle?: string | null;
  teacher_approval_requested_at?: string | null;
  teacherApprovalRequestedAt?: string | null;
  is_approved_teacher?: boolean;
  isApprovedTeacher?: boolean;
}

export function parseTeacherApplicant(raw: RawTeacherApplicant): TeacherApplicant {
  return {
    id: raw.id,
    name: raw.name || raw.email,
    email: raw.email,
    phone: raw.phone ?? null,
    avatarUrl: raw.avatarUrl || raw.avatar_url || null,
    bio: raw.bio || null,
    ordinationTitle: raw.ordinationTitle || raw.ordination_title || null,
    teacherApprovalRequestedAt:
      raw.teacherApprovalRequestedAt || raw.teacher_approval_requested_at || null,
    isApprovedTeacher: Boolean(raw.isApprovedTeacher ?? raw.is_approved_teacher ?? false),
  };
}
