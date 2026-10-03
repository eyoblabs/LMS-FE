import { NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
import { DEFAULT_PROGRAMS } from "@/data/programsData";
import { ProgramItem } from "@/types/program";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await serverAxiosInstance.get("/courses/internal/programs/", {
      validateStatus: () => true,
    });

    if (res.status === 200) {
      const rawList = Array.isArray(res.data?.results)
        ? res.data.results
        : Array.isArray(res.data)
        ? res.data
        : [];

      if (rawList.length > 0) {
        const mapped: ProgramItem[] = rawList.map((p: Record<string, unknown>, idx: number) => ({
          id: String(p.id || idx),
          slug: String(p.slug || p.id || `program-${idx}`),
          title: String(p.name || p.title || "Academic Program"),
          titleAmharic: typeof p.nameAmharic === "string" ? p.nameAmharic : undefined,
          duration: typeof p.duration === "string" ? p.duration : "2 years",
          rating: typeof p.rating === "number" || typeof p.rating === "string" ? p.rating : "5.0",
          image: typeof p.image === "string" ? p.image : DEFAULT_PROGRAMS[idx % DEFAULT_PROGRAMS.length].image,
          description: typeof p.description === "string" ? p.description : undefined,
          enrolledStudents: typeof p.enrolledStudents === "number" ? p.enrolledStudents : 100,
        }));
        return NextResponse.json({ success: true, data: mapped });
      }
    }

    return NextResponse.json({ success: true, data: DEFAULT_PROGRAMS });
  } catch (error) {
    console.error("Programs API route error, using defaults:", error);
    return NextResponse.json({ success: true, data: DEFAULT_PROGRAMS });
  }
}
