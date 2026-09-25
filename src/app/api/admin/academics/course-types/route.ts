import { NextRequest, NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
import { AcademicCourseType, CourseTypeStats } from "@/types/admin/courseType";

export const dynamic = "force-dynamic";

interface CourseItem {
  id: string;
  courseType?: string;
  isFree?: boolean;
  students?: number;
}

interface CohortItem {
  id: string;
  course?: string;
}

const customCourseTypes: AcademicCourseType[] = [];

export async function GET() {
  try {
    let courses: CourseItem[] = [];
    let cohorts: CohortItem[] = [];

    const courseRes = await serverAxiosInstance.get("/courses/", { validateStatus: () => true });
    if (courseRes.status === 200) {
      courses = Array.isArray(courseRes.data?.results) ? courseRes.data.results : Array.isArray(courseRes.data) ? courseRes.data : [];
    }

    const cohortRes = await serverAxiosInstance.get("/cohorts/", { validateStatus: () => true });
    if (cohortRes.status === 200) {
      cohorts = Array.isArray(cohortRes.data?.results) ? cohortRes.data.results : Array.isArray(cohortRes.data) ? cohortRes.data : [];
    }

    const longCourses = courses.filter((c) => c.courseType === "long_term");
    const shortCourses = courses.filter((c) => c.courseType === "short_term");
    const freeCourses = courses.filter((c) => Boolean(c.isFree));

    const sumStudents = (list: CourseItem[]) => list.reduce((sum, c) => sum + (c.students || 0), 0);

    const baseTypes: AcademicCourseType[] = [
      {
        id: "ct-long",
        code: "CT-LONG-01",
        slug: "long-term",
        name: "Long-Term Academic Program",
        nameAmharic: "የረጅም ጊዜ መደበኛ ትምህርት",
        deliveryMode: "Hybrid",
        description: "Multi-semester canonical curriculum with structured syllabi and examinations.",
        courseCount: longCourses.length,
        studentCount: sumStudents(longCourses),
        hasCertificate: true,
        hasAttendance: true,
        status: "Active",
        color: "#30402C",
        createdAt: "2024-09-01",
        updatedAt: "2026-09-24",
      },
      {
        id: "ct-short",
        code: "CT-SHRT-02",
        slug: "short-term",
        name: "Short-Term Intensive Course",
        nameAmharic: "የአጭር ጊዜ የተጠናከረ ትምህርት",
        deliveryMode: "Self-Paced",
        description: "Accelerated modules focusing on specialized liturgical chanting or theological doctrine.",
        courseCount: shortCourses.length,
        studentCount: sumStudents(shortCourses),
        hasCertificate: true,
        hasAttendance: false,
        status: "Active",
        color: "#D9A441",
        createdAt: "2024-09-01",
        updatedAt: "2026-09-24",
      },
      {
        id: "ct-cohort",
        code: "CT-CHRT-03",
        slug: "live-cohort",
        name: "Scheduled Cohort / Live Delivery",
        nameAmharic: "የቀጥታ ጉባኤ / የቡድን ትምህርት",
        deliveryMode: "Live",
        description: "Scheduled live video classes with synchronized milestones and attendance monitoring.",
        courseCount: cohorts.length,
        studentCount: cohorts.length * 15,
        hasCertificate: true,
        hasAttendance: true,
        status: "Active",
        color: "#556B3A",
        createdAt: "2024-09-01",
        updatedAt: "2026-09-24",
      },
      {
        id: "ct-audit",
        code: "CT-AUDT-04",
        slug: "open-audit",
        name: "Open Community Audit",
        nameAmharic: "ክፍት ትምህርት (ያለ ፈተና)",
        deliveryMode: "Audit",
        description: "Free public access to theological literature and recorded lectures without grading.",
        courseCount: freeCourses.length,
        studentCount: sumStudents(freeCourses),
        hasCertificate: false,
        hasAttendance: false,
        status: "Active",
        color: "#7A8272",
        createdAt: "2024-09-01",
        updatedAt: "2026-09-24",
      },
    ];

    const all = [...baseTypes, ...customCourseTypes];
    const stats: CourseTypeStats = {
      totalTypes: all.length,
      activeTypes: all.filter((t) => t.status === "Active").length,
      totalCoursesMapped: courses.length,
      totalEnrolledStudents: all.reduce((sum, t) => sum + t.studentCount, 0),
    };

    return NextResponse.json({ courseTypes: all, stats }, { status: 200 });
  } catch (error: unknown) {
    console.error("Course Types API error:", error);
    return NextResponse.json({ error: "Failed to load course types" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

    const newType: AcademicCourseType = {
      id: `ct-${Date.now().toString(36)}`,
      code: body.code || `CT-${body.name.slice(0, 4).toUpperCase()}-0${customCourseTypes.length + 5}`,
      slug: (body.slug || body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: body.name,
      nameAmharic: body.nameAmharic || body.name,
      deliveryMode: body.deliveryMode || "Hybrid",
      description: body.description || "",
      courseCount: 0,
      studentCount: 0,
      hasCertificate: Boolean(body.hasCertificate),
      hasAttendance: Boolean(body.hasAttendance),
      status: body.status || "Active",
      color: body.color || "#30402C",
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };

    customCourseTypes.push(newType);
    return NextResponse.json(newType, { status: 201 });
  } catch (error: unknown) {
    console.error("Create Course Type error:", error);
    return NextResponse.json({ error: "Failed to create course type" }, { status: 500 });
  }
}
