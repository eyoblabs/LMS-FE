import { NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { PermissionDefinition, SystemRole } from '@/types/admin/permissions';

const BASE_PERMISSIONS: Omit<PermissionDefinition, 'userCount'>[] = [
  // Governance & Users
  {
    id: 'perm-user-view',
    code: 'users.view',
    name: 'View User Directory',
    description: 'Access complete user profiles, account metadata, and enrollment records.',
    module: 'Governance',
    risk: 'Medium',
    roles: ['admin'],
  },
  {
    id: 'perm-user-status',
    code: 'users.manage_status',
    name: 'Suspend & Reinstate Accounts',
    description: 'Toggle platform access status to prevent unauthorized access or abuse.',
    module: 'Governance',
    risk: 'High',
    roles: ['admin'],
  },
  {
    id: 'perm-user-role',
    code: 'users.assign_role',
    name: 'Assign User Roles',
    description: 'Promote or demote users between Student, Teacher, Committee, and Admin.',
    module: 'Governance',
    risk: 'Critical',
    roles: ['admin'],
  },
  {
    id: 'perm-user-teacher-accredit',
    code: 'users.approve_teacher',
    name: 'Accredit Instructors',
    description: 'Review and approve teacher application requests for course creation.',
    module: 'Governance',
    risk: 'High',
    roles: ['admin'],
  },
  {
    id: 'perm-user-ai-grant',
    code: 'users.grant_ai',
    name: 'Authorize AI Co-pilot Tools',
    description: 'Grant instructors advanced manuscript and curriculum AI generation features.',
    module: 'Governance',
    risk: 'Medium',
    roles: ['admin'],
  },

  // Courses & Curriculum
  {
    id: 'perm-course-create',
    code: 'courses.create',
    name: 'Create Course Modules',
    description: 'Draft course outlines, upload syllabus materials, and create lessons.',
    module: 'Curriculum',
    risk: 'Standard',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-course-publish',
    code: 'courses.publish',
    name: 'Publish Course to Catalog',
    description: 'Make reviewed courses available for student discovery and enrollment.',
    module: 'Curriculum',
    risk: 'High',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-course-archive',
    code: 'courses.archive',
    name: 'Archive Deprecated Courses',
    description: 'Retire concluded course tracks while preserving student historical progress.',
    module: 'Curriculum',
    risk: 'Medium',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-course-emergency-unpublish',
    code: 'courses.emergency_unpublish',
    name: 'Emergency Unpublish',
    description: 'Immediately revoke live course visibility across the platform for doctrinal review.',
    module: 'Curriculum',
    risk: 'Critical',
    roles: ['admin'],
  },

  // Theological Review (Gemgami)
  {
    id: 'perm-review-audit',
    code: 'moderation.manuscript_audit',
    name: 'Audit Theological Manuscripts',
    description: 'Inspect lesson theological texts and scriptural citations for orthodoxy.',
    module: 'Review',
    risk: 'High',
    roles: ['admin', 'committee'],
  },
  {
    id: 'perm-review-vote',
    code: 'moderation.committee_vote',
    name: 'Cast Theological Board Vote',
    description: 'Submit formal approve/reject consensus votes on pending course submissions.',
    module: 'Review',
    risk: 'High',
    roles: ['admin', 'committee'],
  },
  {
    id: 'perm-review-override',
    code: 'moderation.override_approval',
    name: 'Executive Review Override',
    description: 'Administrative bypass for theological blocks in extraordinary pastoral circumstances.',
    module: 'Review',
    risk: 'Critical',
    roles: ['admin'],
  },

  // Academic Assessments
  {
    id: 'perm-assess-quiz',
    code: 'assessments.create_quiz',
    name: 'Author Graded Quizzes',
    description: 'Create multiple-choice questions, passage analyses, and exam timers.',
    module: 'Assessments',
    risk: 'Standard',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-assess-grade',
    code: 'assessments.grade_submissions',
    name: 'Grade Student Submissions',
    description: 'Assess essay answers, verify recitation records, and submit scores.',
    module: 'Assessments',
    risk: 'Standard',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-assess-certify',
    code: 'assessments.issue_certificate',
    name: 'Issue Verified Certificates',
    description: 'Mint and digitally sign verified graduation and completion certificates.',
    module: 'Assessments',
    risk: 'High',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-assess-take',
    code: 'assessments.take_quiz',
    name: 'Participate in Assessments',
    description: 'Attempt assigned course examinations and view verified score cards.',
    module: 'Assessments',
    risk: 'Standard',
    roles: ['admin', 'teacher', 'committee', 'student'],
  },

  // Finance & Gateways
  {
    id: 'perm-fin-ledger',
    code: 'finance.view_ledger',
    name: 'Audit Financial Ledger',
    description: 'Inspect tuition transactions, platform fee splits, and settlement statements.',
    module: 'Finance',
    risk: 'High',
    roles: ['admin'],
  },
  {
    id: 'perm-fin-payout',
    code: 'finance.approve_payout',
    name: 'Approve Teacher Payouts',
    description: 'Authorize telebirr, CBE, and bank transfers to course instructors.',
    module: 'Finance',
    risk: 'Critical',
    roles: ['admin'],
  },
  {
    id: 'perm-fin-refund',
    code: 'finance.process_refund',
    name: 'Authorize Student Refunds',
    description: 'Process tuition chargebacks or refunds according to platform guidelines.',
    module: 'Finance',
    risk: 'High',
    roles: ['admin'],
  },

  // Virtual Gubae & Media
  {
    id: 'perm-media-host',
    code: 'streaming.host_live',
    name: 'Host Virtual Gubae Classrooms',
    description: 'Initiate LiveKit audio/video rooms, share lesson presentations, and broadcast.',
    module: 'Media',
    risk: 'High',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-media-moderate',
    code: 'streaming.moderate_chat',
    name: 'Moderate Live Stream & Chat',
    description: 'Mute participants, control raised hands, and manage live stream decorum.',
    module: 'Media',
    risk: 'Medium',
    roles: ['admin', 'teacher'],
  },
  {
    id: 'perm-media-attend',
    code: 'streaming.attend_class',
    name: 'Attend Live Broadcasts',
    description: 'Join real-time video liturgies, participate in Q&A, and listen to recordings.',
    module: 'Media',
    risk: 'Standard',
    roles: ['admin', 'teacher', 'committee', 'student'],
  },
];

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Query real user counts per role in parallel
    const roles: SystemRole[] = ['admin', 'committee', 'teacher', 'student'];
    const roleCounts: Record<SystemRole, number> = {
      admin: 0,
      committee: 0,
      teacher: 0,
      student: 0,
    };

    const countPromises = roles.map(async (r) => {
      try {
        const res = await serverAxiosInstance.get('/auth/users/', {
          headers: { Authorization: `Bearer ${token}` },
          params: { role: r, page_size: 1 },
          validateStatus: () => true,
        });
        if (res.status === 200 && typeof res.data?.count === 'number') {
          roleCounts[r] = res.data.count;
        }
      } catch (e) {
        console.warn(`Failed to fetch count for role ${r}:`, e);
      }
    });

    await Promise.all(countPromises);

    const permissions: PermissionDefinition[] = BASE_PERMISSIONS.map((p) => {
      const userCount = p.roles.reduce((acc, role) => acc + (roleCounts[role] || 0), 0);
      return {
        ...p,
        userCount,
        lastAudited: 'Today',
      };
    });

    const totalUsersWithAccess = Object.values(roleCounts).reduce((a, b) => a + b, 0);
    const criticalPermissionsCount = permissions.filter((p) => p.risk === 'Critical').length;

    return NextResponse.json({
      permissions,
      roleCounts,
      stats: {
        totalPermissions: permissions.length,
        totalRoles: roles.length,
        totalUsersWithAccess,
        criticalPermissionsCount,
        roleCounts,
      },
    });
  } catch (error: unknown) {
    console.error('Admin Permissions API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
