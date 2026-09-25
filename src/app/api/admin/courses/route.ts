import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { AdminCourse, CourseOversightStats, CourseStatus } from "@/types/admin/courses";

export const dynamic = "force-dynamic";

interface RawBackendCourse {
  id: string;
  title: string;
  title_amharic?: string;
  titleAmharic?: string;
  description?: string;
  category?: string;
  course_type?: string;
  courseType?: string;
  program?: string;
  program_name?: string;
  programName?: string;
  teacher?: string;
  teacher_name?: string;
  teacherName?: string;
  teacher_email?: string;
  teacherEmail?: string;
  teacher_avatar?: string | null;
  teacherAvatar?: string | null;
  is_free?: boolean;
  isFree?: boolean;
  price?: string | number;
  currency?: string;
  thumbnail?: string | null;
  is_published?: boolean;
  isPublished?: boolean;
  published_at?: string | null;
  publishedAt?: string | null;
  is_archived?: boolean;
  isArchived?: boolean;
  archived_at?: string | null;
  archivedAt?: string | null;
  review_status?: "not_submitted" | "in_review" | "approved";
  reviewStatus?: "not_submitted" | "in_review" | "approved";
  students?: number;
  lessons_count?: number;
  lessonsCount?: number;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
}

function computeCourseStatus(raw: RawBackendCourse): CourseStatus {
  const isArchived = raw.is_archived ?? raw.isArchived ?? false;
  if (isArchived) return "Archived";

  const isPublished = raw.is_published ?? raw.isPublished ?? false;
  if (isPublished) return "Published";

  const reviewStatus = raw.review_status ?? raw.reviewStatus ?? "not_submitted";
  if (reviewStatus === "in_review") return "In Review";
  if (reviewStatus === "approved") return "Approved";

  return "Draft";
}

function normalizeCourse(raw: RawBackendCourse): AdminCourse {
  const isArchived = raw.is_archived ?? raw.isArchived ?? false;
  const isPublished = raw.is_published ?? raw.isPublished ?? false;
  const reviewStatus = (raw.review_status ?? raw.reviewStatus ?? "not_submitted") as
    | "not_submitted"
    | "in_review"
    | "approved";

  return {
    id: raw.id,
    title: raw.title || "Untitled Course",
    titleAmharic: raw.title_amharic || raw.titleAmharic || "",
    description: raw.description || "",
    category: raw.category || "theology",
    courseType: (raw.course_type || raw.courseType || "long_term") as "long_term" | "short_term",
    program: raw.program || null,
    programName: raw.program_name || raw.programName || null,
    teacher: raw.teacher || null,
    teacherName: raw.teacher_name || raw.teacherName || "Unassigned",
    teacherEmail: raw.teacher_email || raw.teacherEmail || null,
    teacherAvatar: raw.teacher_avatar || raw.teacherAvatar || null,
    isFree: raw.is_free ?? raw.isFree ?? false,
    price: raw.price || "0.00",
    currency: raw.currency || "ETB",
    thumbnail: raw.thumbnail || null,
    isPublished,
    publishedAt: raw.published_at || raw.publishedAt || null,
    isArchived,
    archivedAt: raw.archived_at || raw.archivedAt || null,
    reviewStatus,
    status: computeCourseStatus(raw),
    students: raw.students || 0,
    lessonsCount: raw.lessons_count ?? raw.lessonsCount ?? 0,
    createdAt: raw.created_at || raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updated_at || raw.updatedAt || new Date().toISOString(),
  };
}

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    const { searchParams } = req.nextUrl;
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const courseType = searchParams.get("course_type");
    const page = searchParams.get("page") || "1";
    const pageSize = searchParams.get("page_size") || "100";

    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const params: Record<string, string> = {
      all: "true",
      page,
      page_size: pageSize,
    };
    if (search) params.search = search;
    if (category && category !== "All") params.category = category;
    if (courseType && courseType !== "All") params.course_type = courseType;
    if (status && status !== "All") params.status = status.toLowerCase();

    const res = await serverAxiosInstance.get("/courses/", {
      params,
      headers,
      validateStatus: () => true,
    });

    let rawList: RawBackendCourse[] = [];
    let totalCount = 0;

    if (res.status >= 200 && res.status < 300) {
      if (Array.isArray(res.data?.results)) {
        rawList = res.data.results;
        totalCount = res.data.count ?? rawList.length;
      } else if (Array.isArray(res.data)) {
        rawList = res.data;
        totalCount = rawList.length;
      }
    }

    // Also fetch all courses without search/filter to compute comprehensive platform stats
    let allRawCourses = rawList;
    if (search || (status && status !== "All") || (category && category !== "All") || (courseType && courseType !== "All")) {
      try {
        const statsRes = await serverAxiosInstance.get("/courses/", {
          params: { all: "true", page_size: "200" },
          headers,
          validateStatus: () => true,
        });
        if (statsRes.status === 200) {
          allRawCourses = Array.isArray(statsRes.data?.results)
            ? statsRes.data.results
            : Array.isArray(statsRes.data)
              ? statsRes.data
              : rawList;
        }
      } catch {
        allRawCourses = rawList;
      }
    }

    const courses = rawList.map(normalizeCourse);
    const allNormalized = allRawCourses.map(normalizeCourse);

    const stats: CourseOversightStats = {
      totalCourses: allNormalized.length,
      publishedCourses: allNormalized.filter((c) => c.status === "Published").length,
      inReviewCourses: allNormalized.filter((c) => c.status === "In Review").length,
      draftCourses: allNormalized.filter((c) => c.status === "Draft").length,
      archivedCourses: allNormalized.filter((c) => c.status === "Archived").length,
      totalStudents: allNormalized.reduce((acc, c) => acc + (c.students || 0), 0),
      totalLessons: allNormalized.reduce((acc, c) => acc + (c.lessonsCount || 0), 0),
    };

    return NextResponse.json(
      {
        courses,
        stats,
        total: totalCount || courses.length,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Admin Courses API error:", error);
    return NextResponse.json({ error: "Failed to load courses" }, { status: 500 });
  }
}
