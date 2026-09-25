import { NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
import { CurriculumModule, CurriculumStats } from "@/types/admin/academics";

export const dynamic = "force-dynamic";

interface BackendCourse {
  id: string;
  title: string;
  titleAmharic?: string;
  description?: string;
  category?: string;
  courseType?: string;
  program?: string;
  isPublished?: boolean;
  lessonsCount?: number;
  students?: number;
  updatedAt?: string;
}

interface BackendProgram {
  id: string;
  name: string;
}

export async function GET() {
  try {
    let courses: BackendCourse[] = [];
    let programs: BackendProgram[] = [];

    const progRes = await serverAxiosInstance.get("/courses/internal/programs/", { validateStatus: () => true });
    if (progRes.status === 200) {
      programs = Array.isArray(progRes.data?.results) ? progRes.data.results : Array.isArray(progRes.data) ? progRes.data : [];
    }
    const programMap = new Map(programs.map((p) => [p.id, p.name]));

    const courseRes = await serverAxiosInstance.get("/courses/", { validateStatus: () => true });
    if (courseRes.status === 200) {
      courses = Array.isArray(courseRes.data?.results) ? courseRes.data.results : Array.isArray(courseRes.data) ? courseRes.data : [];
    }

    const curriculum: CurriculumModule[] = courses.map((c, idx) => {
      const progName = c.program ? programMap.get(c.program) || "Ecclesiastical Studies" : "General Academic Track";
      const catCode = (c.category || "GEN").slice(0, 4).toUpperCase();
      const isLong = c.courseType === "long_term";

      return {
        id: `curr-${c.id}`,
        code: `${catCode}-MOD-${String(idx + 1).padStart(3, "0")}`,
        title: c.title,
        titleAmharic: c.titleAmharic || c.title,
        programId: c.program || "prog-general",
        programName: progName,
        academicYear: isLong ? 2 : 1,
        semester: isLong ? 2 : 1,
        credits: isLong ? 4 : 2,
        lectureHours: isLong ? 40 : 20,
        practicalHours: isLong ? 20 : 10,
        passingScore: 70,
        totalLessons: c.lessonsCount || 1,
        competencies: [c.category || "Theology", "Scriptural Hermeneutics", "Liturgical Competency"],
        prerequisites: [],
        assessmentMethod: isLong ? "Written Exam + Oral Defense" : "Assignments & Final Quiz",
        status: c.isPublished ? "Active" : "Draft",
        description: c.description || `Curriculum syllabus and module guidelines for ${c.title}.`,
        updatedAt: c.updatedAt ? c.updatedAt.split("T")[0] : new Date().toISOString().split("T")[0],
      };
    });

    const stats: CurriculumStats = {
      totalModules: curriculum.length,
      activeModules: curriculum.filter((m) => m.status === "Active").length,
      totalCreditHours: curriculum.reduce((acc, m) => acc + m.credits, 0),
      totalLessons: curriculum.reduce((acc, m) => acc + m.totalLessons, 0),
    };

    return NextResponse.json({ modules: curriculum, curriculum, stats }, { status: 200 });
  } catch (error: unknown) {
    console.error("Admin Academics Curriculum error:", error);
    return NextResponse.json({ error: "Failed to load curriculum modules" }, { status: 500 });
  }
}
