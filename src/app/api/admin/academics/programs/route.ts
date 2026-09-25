import { NextRequest, NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
import { AcademicProgram, ProgramStats } from "@/types/admin/academics";

export const dynamic = "force-dynamic";

interface BackendCourse {
  id: string;
  title: string;
  titleAmharic?: string;
  program?: string;
  programId?: string;
  courseType?: string;
  students?: number;
}

interface BackendProgram {
  id: string;
  name: string;
  nameAmharic?: string;
  nameGeez?: string;
  description?: string;
  requiresAdmission?: boolean;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export async function GET() {
  try {
    let programsData: BackendProgram[] = [];
    let courses: BackendCourse[] = [];

    const progRes = await serverAxiosInstance.get("/courses/internal/programs/", { validateStatus: () => true });
    if (progRes.status === 200) {
      programsData = Array.isArray(progRes.data?.results) ? progRes.data.results : Array.isArray(progRes.data) ? progRes.data : [];
    }

    const courseRes = await serverAxiosInstance.get("/courses/", { validateStatus: () => true });
    if (courseRes.status === 200) {
      courses = Array.isArray(courseRes.data?.results) ? courseRes.data.results : Array.isArray(courseRes.data) ? courseRes.data : [];
    }

    const programs: AcademicProgram[] = programsData.map((p, idx) => {
      const matchedCourses = courses.filter((c) => c.program === p.id || c.programId === p.id);
      const totalStudents = matchedCourses.reduce((sum, c) => sum + (c.students || 0), 0);

      return {
        id: p.id,
        code: `PROG-${p.name.slice(0, 4).toUpperCase()}-${String(idx + 1).padStart(3, "0")}`,
        name: p.name,
        nameAmharic: p.nameAmharic || p.name,
        type: p.requiresAdmission ? "long_term" : "certificate",
        department: p.nameGeez || "Ecclesiastical Studies",
        duration: p.requiresAdmission ? "3 Years" : "1 Year",
        totalSemesters: p.requiresAdmission ? 6 : 2,
        totalCredits: matchedCourses.length * 3 || 12,
        enrolledStudents: totalStudents,
        courseCount: matchedCourses.length,
        leadInstructor: "Academic Faculty",
        status: p.isActive === false ? "Draft" : "Active",
        description: p.description || "Official academic department and canonical track.",
        courses: matchedCourses.map((c, cIdx) => ({
          id: c.id,
          title: c.title,
          code: `CRS-${String(cIdx + 1).padStart(3, "0")}`,
          semester: (cIdx % 2) + 1,
          credits: 3,
        })),
        createdAt: p.createdAt ? p.createdAt.split("T")[0] : new Date().toISOString().split("T")[0],
        updatedAt: p.updatedAt ? p.updatedAt.split("T")[0] : new Date().toISOString().split("T")[0],
      };
    });

    const stats: ProgramStats = {
      totalPrograms: programs.length,
      activePrograms: programs.filter((p) => p.status === "Active").length,
      totalEnrollments: programs.reduce((acc, p) => acc + p.enrolledStudents, 0),
      totalCourses: programs.reduce((acc, p) => acc + p.courseCount, 0),
      traditionalTracks: programs.filter((p) => p.type === "long_term").length,
    };

    return NextResponse.json({ programs, stats }, { status: 200 });
  } catch (error: unknown) {
    console.error("Admin Academics Programs error:", error);
    return NextResponse.json({ error: "Failed to load academic programs" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const payload = {
      name: body.name,
      name_amharic: body.nameAmharic || "",
      name_geez: body.nameGeez || "",
      description: body.description || "",
      requires_admission: body.type === "long_term",
      is_active: body.status !== "Draft",
    };
    const res = await serverAxiosInstance.post("/courses/internal/programs/", payload, { validateStatus: () => true });
    return NextResponse.json(res.data, { status: res.status });
  } catch (error: unknown) {
    console.error("Create Program error:", error);
    return NextResponse.json({ error: "Failed to create program" }, { status: 500 });
  }
}
