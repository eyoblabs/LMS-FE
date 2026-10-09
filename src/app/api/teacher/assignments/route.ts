import { NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const headers = { 'Authorization': `Bearer ${token}` };

    const [assignmentsRes, coursesRes] = await Promise.all([
      serverAxiosInstance.get('/courses/teacher_assignments/', { headers, validateStatus: () => true }),
      serverAxiosInstance.get('/courses/?is_teacher=true', { headers, validateStatus: () => true }),
    ]);

    if (assignmentsRes.status === 401 || coursesRes.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (assignmentsRes.status < 200 || assignmentsRes.status >= 300) {
      return NextResponse.json([]);
    }

    const courseIdByTitle = new Map<string, string>();
    for (const course of coursesRes.data?.results || []) {
      if (course?.id && course?.title) {
        courseIdByTitle.set(course.title, course.id);
      }
    }

    const items = assignmentsRes.data?.data || assignmentsRes.data || [];
    return NextResponse.json(items.map((a: {
      title?: string;
      courseId?: string;
      course?: string | { id?: string; title?: string };
      courseTitle?: string;
      courseField?: string;
    }) => {
      // Try multiple ways to extract courseId
      let courseId = a.courseId;
      
      if (!courseId && typeof a.course === "string") {
        // If course is a string, it might already be the ID
        courseId = a.course;
      }
      
      if (!courseId && typeof a.course === "object" && a.course?.id) {
        // If course is a nested object with id
        courseId = a.course.id;
      }
      
      // Last resort: try to find by title
      if (!courseId && a.courseTitle) {
        courseId = courseIdByTitle.get(a.courseTitle);
      }

      // Fallback title mapping if we still don't have courseId
      if (!courseId) {
        const nestedTitle = typeof a.course === "object" && a.course?.title 
          ? a.course.title 
          : a.courseTitle;
        if (nestedTitle) {
          courseId = courseIdByTitle.get(nestedTitle);
        }
      }

      // Log warning if we still couldn't find courseId
      if (!courseId && a.courseTitle) {
        console.warn(`[TeacherAssignments] Could not resolve courseId for assignment "${a.title || "Unknown"}" with courseTitle "${a.courseTitle}"`);
      }

      return { 
        ...a, 
        courseId: courseId || "", 
        courseTitle: a.courseTitle || (typeof a.course === "object" ? a.course?.title : "") || ""
      };
    }));
  } catch (error: unknown) {
    console.error('Teacher Assignments API error:', error);
    return NextResponse.json([]);
  }
};

