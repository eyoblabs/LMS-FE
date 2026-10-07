import { NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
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

      const mapped: ProgramItem[] = rawList.map((p: Record<string, unknown>, idx: number) => ({
        id: String(p.id || idx),
        slug: String(p.slug || p.id || `program-${idx}`),
        title: String(p.name || p.title || "Academic Program"),
        titleAmharic: typeof p.nameAmharic === "string" ? p.nameAmharic : undefined,
        duration: typeof p.duration === "string" ? p.duration : "2 years",
        rating: typeof p.rating === "number" || typeof p.rating === "string" ? p.rating : "5.0",
        image: typeof p.image === "string" ? p.image : "/assets/bg--mask-group.png",
        description: typeof p.description === "string" ? p.description : undefined,
        enrolledStudents: typeof p.enrolledStudents === "number" ? p.enrolledStudents : 0,
      }));
      return NextResponse.json({ success: true, data: mapped });
    }

    return NextResponse.json(
      { success: false, error: res.data?.detail || "Failed to load programs", data: [] },
      { status: res.status }
    );
  } catch (error) {
    console.error("Programs API route error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error", data: [] },
      { status: 500 }
    );
  }
}
