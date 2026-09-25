import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { AdminCourse, AdminCourseLesson, CourseStatus } from "@/types/admin/courses";

export const dynamic = "force-dynamic";

interface RawLesson {
  id: string;
  course?: string;
  title: string;
  order: number;
  duration_seconds?: number;
  durationSeconds?: number;
  is_preview?: boolean;
  isPreview?: boolean;
  video_url?: string | null;
  videoUrl?: string | null;
  audio_url?: string | null;
  audioUrl?: string | null;
  pdf_url?: string | null;
  pdfUrl?: string | null;
  hls_master_url?: string | null;
  hlsMasterUrl?: string | null;
  transcoding_status?: string;
  transcodingStatus?: string;
  created_at?: string;
  createdAt?: string;
}

interface RawCourseDetail {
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
  lessons?: RawLesson[];
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
}

function computeStatus(raw: RawCourseDetail): CourseStatus {
  if (raw.is_archived ?? raw.isArchived ?? false) return "Archived";
  if (raw.is_published ?? raw.isPublished ?? false) return "Published";
  const rStatus = raw.review_status ?? raw.reviewStatus ?? "not_submitted";
  if (rStatus === "in_review") return "In Review";
  if (rStatus === "approved") return "Approved";
  return "Draft";
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await serverAxiosInstance.get(`/courses/${courseId}/`, {
      headers,
      validateStatus: () => true,
    });

    if (res.status === 404) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (res.status >= 200 && res.status < 300) {
      const data: RawCourseDetail = res.data;
      const lessons: AdminCourseLesson[] = (data.lessons || []).map((l) => ({
        id: l.id,
        courseId,
        title: l.title,
        order: l.order,
        durationSeconds: l.duration_seconds ?? l.durationSeconds ?? 0,
        isPreview: l.is_preview ?? l.isPreview ?? false,
        videoUrl: l.video_url || l.videoUrl || null,
        audioUrl: l.audio_url || l.audioUrl || null,
        pdfUrl: l.pdf_url || l.pdfUrl || null,
        hlsMasterUrl: l.hls_master_url || l.hlsMasterUrl || null,
        transcodingStatus: l.transcoding_status || l.transcodingStatus || "completed",
        createdAt: l.created_at || l.createdAt || new Date().toISOString(),
      }));

      const course: AdminCourse = {
        id: data.id,
        title: data.title,
        titleAmharic: data.title_amharic || data.titleAmharic || "",
        description: data.description || "",
        category: data.category || "theology",
        courseType: (data.course_type || data.courseType || "long_term") as "long_term" | "short_term",
        program: data.program || null,
        programName: data.program_name || data.programName || null,
        teacher: data.teacher || null,
        teacherName: data.teacher_name || data.teacherName || "Unassigned",
        teacherEmail: data.teacher_email || data.teacherEmail || null,
        teacherAvatar: data.teacher_avatar || data.teacherAvatar || null,
        isFree: data.is_free ?? data.isFree ?? false,
        price: data.price || "0.00",
        currency: data.currency || "ETB",
        thumbnail: data.thumbnail || null,
        isPublished: data.is_published ?? data.isPublished ?? false,
        publishedAt: data.published_at || data.publishedAt || null,
        isArchived: data.is_archived ?? data.isArchived ?? false,
        archivedAt: data.archived_at || data.archivedAt || null,
        reviewStatus: data.review_status ?? data.reviewStatus ?? "not_submitted",
        status: computeStatus(data),
        students: data.students || 0,
        lessonsCount: lessons.length || data.lessons_count || data.lessonsCount || 0,
        lessons,
        createdAt: data.created_at || data.createdAt || new Date().toISOString(),
        updatedAt: data.updated_at || data.updatedAt || new Date().toISOString(),
      };

      return NextResponse.json({ course }, { status: 200 });
    }

    return NextResponse.json({ error: "Failed to fetch course details" }, { status: res.status });
  } catch (error: unknown) {
    console.error("Admin Course Detail API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const body = await req.json();

    const res = await serverAxiosInstance.patch(`/courses/${courseId}/`, body, {
      headers,
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ course: res.data }, { status: 200 });
    }

    return NextResponse.json(
      { error: res.data?.detail || "Failed to update course" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Admin Course Update API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await serverAxiosInstance.delete(`/courses/${courseId}/`, {
      headers,
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ message: "Course deleted successfully" }, { status: 200 });
    }

    return NextResponse.json(
      { error: res.data?.detail || "Failed to delete course" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Admin Course Delete API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
