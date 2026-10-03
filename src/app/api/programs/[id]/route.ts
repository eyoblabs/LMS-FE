import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_PROGRAMS, DEFAULT_PROGRAM_DETAIL } from "@/data/programsData";
import { ProgramDetail } from "@/types/program";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json({ error: "Program ID is required" }, { status: 400 });
    }

    const matched = DEFAULT_PROGRAMS.find((p) => p.id === id || p.slug === id);

    const programDetail: ProgramDetail = {
      ...DEFAULT_PROGRAM_DETAIL,
      id: matched ? matched.id : id,
      slug: matched ? matched.slug : id,
      title: matched ? matched.title : DEFAULT_PROGRAM_DETAIL.title,
      duration: matched ? matched.duration : DEFAULT_PROGRAM_DETAIL.duration,
      rating: matched ? matched.rating : DEFAULT_PROGRAM_DETAIL.rating,
      image: matched ? matched.image : DEFAULT_PROGRAM_DETAIL.image,
      description: matched?.description || DEFAULT_PROGRAM_DETAIL.description,
    };

    return NextResponse.json({ success: true, data: programDetail });
  } catch (error) {
    console.error("Program detail API route error:", error);
    return NextResponse.json({ success: true, data: DEFAULT_PROGRAM_DETAIL });
  }
}
