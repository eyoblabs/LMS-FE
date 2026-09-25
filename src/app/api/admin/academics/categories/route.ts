import { NextRequest, NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";
import { AcademicCategory, CategoryStats } from "@/types/admin/category";

export const dynamic = "force-dynamic";

interface CourseItem {
  id: string;
  title: string;
  category?: string;
  students?: number;
}

const customCategories: AcademicCategory[] = [];

const CATEGORY_METADATA: Record<string, { code: string; name: string; am: string; gz: string; desc: string; color: string }> = {
  theology: { code: "CAT-THEO-01", name: "Theology & Dogmatics", am: "ነገረ መለኮት እና ዶግማ", gz: "ነገረ መለኮት", desc: "Orthodox Tewahedo systematic theology, Patristics, and Christology.", color: "#D9A441" },
  language: { code: "CAT-LANG-02", name: "Ge'ez Language & Grammar", am: "ግዕዝ ቋንቋ እና ሰዋስው", gz: "ልሳነ ግዕዝ", desc: "Classical Ge'ez linguistics, morphology, syntax, and ancient script translation.", color: "#30402C" },
  liturgy: { code: "CAT-LIT-03", name: "Liturgy & Church Sacraments", am: "ሥርዓተ ቅዳሴ እና ምሥጢራተ ቤተክርስቲያን", gz: "ሥርዓተ ቤተ ክርስቲያን", desc: "The 14 Anaphoras (Qeddase), liturgical prayers, rituals, and the Holy Mysteries.", color: "#556B3A" },
  history: { code: "CAT-HIST-04", name: "Church History & Monasticism", am: "የቤተክርስቲያን ታሪክ እና ገዳማዊ ሕይወት", gz: "ዜና አበው", desc: "Apostolic era, the Nine Saints, imperial history, and holy monastic heritage.", color: "#C27A23" },
  other: { code: "CAT-OTHR-05", name: "Ecclesiastical Canon & General", am: "አጠቃላይ የቤተክርስቲያን ትምህርት", gz: "ሥርዓተ ቀኖና", desc: "Church governance, Christian ethics, and inter-disciplinary studies.", color: "#7A8272" },
};

export async function GET() {
  try {
    let courses: CourseItem[] = [];

    const courseRes = await serverAxiosInstance.get("/courses/", { validateStatus: () => true });
    if (courseRes.status === 200) {
      courses = Array.isArray(courseRes.data?.results) ? courseRes.data.results : Array.isArray(courseRes.data) ? courseRes.data : [];
    }

    const catStats: Record<string, { count: number; students: number }> = {};
    for (const c of courses) {
      const cat = (c.category || "theology").toLowerCase();
      if (!catStats[cat]) catStats[cat] = { count: 0, students: 0 };
      catStats[cat].count += 1;
      catStats[cat].students += c.students || 0;
    }

    const baseCategories: AcademicCategory[] = Object.entries(CATEGORY_METADATA).map(([slug, meta]) => ({
      id: `cat-${slug}`,
      code: meta.code,
      slug,
      name: meta.name,
      nameAmharic: meta.am,
      nameGeez: meta.gz,
      description: meta.desc,
      courseCount: catStats[slug]?.count || 0,
      studentCount: catStats[slug]?.students || 0,
      status: "Active",
      color: meta.color,
      createdAt: "2024-09-01",
      updatedAt: "2026-09-24",
    }));

    const all = [...baseCategories, ...customCategories];
    const stats: CategoryStats = {
      totalCategories: all.length,
      activeCategories: all.filter((c) => c.status === "Active").length,
      totalCoursesMapped: courses.length,
      totalStudentsEnrolled: all.reduce((sum, c) => sum + c.studentCount, 0),
    };

    return NextResponse.json({ categories: all, stats }, { status: 200 });
  } catch (error: unknown) {
    console.error("Admin Academics Categories error:", error);
    return NextResponse.json({ error: "Failed to load academic categories" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name) return NextResponse.json({ error: "Category name is required" }, { status: 400 });

    const newCategory: AcademicCategory = {
      id: `cat-${Date.now().toString(36)}`,
      code: body.code || `CAT-${body.name.slice(0, 4).toUpperCase()}-0${customCategories.length + 6}`,
      slug: (body.slug || body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: body.name,
      nameAmharic: body.nameAmharic || body.name,
      nameGeez: body.nameGeez || "",
      description: body.description || "",
      courseCount: 0,
      studentCount: 0,
      status: body.status || "Active",
      color: body.color || "#30402C",
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };

    customCategories.push(newCategory);
    return NextResponse.json(newCategory, { status: 201 });
  } catch (error: unknown) {
    console.error("Create Category error:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
