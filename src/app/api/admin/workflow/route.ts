import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { WorkflowItem, GemgamiWorkloadItem, WorkflowNotificationLog } from "@/types/admin/workflow";

interface BackendCourse {
  id: string;
  title: string;
  code?: string;
  category?: { name: string } | string;
  instructor?: { name?: string; email?: string };
  teacher_name?: string;
  teacher_email?: string;
  status: string;
  created_at?: string;
}

interface BackendUser {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  firstName?: string;
  lastName?: string;
}

interface BackendModerationItem {
  id: string;
  content_type?: { model: string };
  status: string;
  requester?: BackendUser;
  reviewer?: BackendUser;
  review_notes?: string;
  created_at?: string;
}

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const authHeaders = { Authorization: `Bearer ${token}` };
    const { searchParams } = new URL(req.url);
    const subItem = searchParams.get("subItem") || "pipeline";

    if (subItem === "gemgami-assignment") {
      const res = await serverAxiosInstance.get("/auth/users/", {
        headers: authHeaders,
        params: { role: "committee", page_size: 50 },
        validateStatus: () => true,
      });
      const users: BackendUser[] = Array.isArray(res.data?.results) ? res.data.results : [];
      const reviewers: GemgamiWorkloadItem[] = users.map((u, i) => {
        const name = [u.first_name || u.firstName, u.last_name || u.lastName].filter(Boolean).join(" ") || u.email;
        return {
          id: u.id,
          reviewerName: name,
          title: "Theological Review Scholar",
          specialization: i % 2 === 0 ? "Patristics & Dogma" : "Ge'ez & Hermeneutics",
          activeReviews: 1,
          completedReviews: 10 + i * 2,
          averageTurnaroundDays: 2.5,
          status: "Available",
        };
      });
      return NextResponse.json({ success: true, data: reviewers });
    }

    if (subItem === "student-notification") {
      const res = await serverAxiosInstance.get("/courses/", {
        headers: authHeaders,
        params: { page_size: 20 },
        validateStatus: () => true,
      });
      const courses: BackendCourse[] = Array.isArray(res.data?.results) ? res.data.results : [];
      const notifications: WorkflowNotificationLog[] = courses.slice(0, 5).map((c, i) => ({
        id: `notif-${c.id.slice(0, 8)}`,
        courseTitle: c.title,
        audience: i % 2 === 0 ? "All Students" : "Enrolled Students",
        channel: i % 2 === 0 ? "Push Notification" : "Email",
        sentAt: c.created_at || new Date().toISOString(),
        recipientsCount: 150 + i * 50,
        status: "Delivered",
      }));
      return NextResponse.json({ success: true, data: notifications });
    }

    // Default: pipeline
    const [coursesRes, moderationRes] = await Promise.all([
      serverAxiosInstance.get("/courses/", {
        headers: authHeaders,
        params: { page_size: 50 },
        validateStatus: () => true,
      }),
      serverAxiosInstance.get("/moderation/queue/", {
        headers: authHeaders,
        params: { page_size: 50 },
        validateStatus: () => true,
      }),
    ]);

    const courses: BackendCourse[] = Array.isArray(coursesRes.data?.results) ? coursesRes.data.results : [];
    const modItems: BackendModerationItem[] = Array.isArray(moderationRes.data?.results)
      ? moderationRes.data.results
      : [];

    const workflows: WorkflowItem[] = courses.map((c) => {
      const mod = modItems.find((m) => m.id === c.id);
      const teacherName =
        c.instructor?.name || c.teacher_name || "Assigned Instructor";
      const teacherEmail = c.instructor?.email || c.teacher_email || "teacher@gubaye.et";
      const catName =
        typeof c.category === "object" && c.category ? c.category.name : String(c.category || "Theology");

      let currentStage: WorkflowItem["currentStage"] = "gemgami-assignment";
      let status: WorkflowItem["status"] = "Pending Review";

      if (c.status === "published") {
        currentStage = "publication";
        status = "Approved";
      } else if (c.status === "in_review" || mod?.status === "under_review") {
        currentStage = "approval";
        status = "Under Review";
      }

      const domainLower = catName.toLowerCase();
      let theologicalDomain: WorkflowItem["theologicalDomain"] = "Patristics";
      if (domainLower.includes("ge'ez") || domainLower.includes("language")) {
        theologicalDomain = "Ge'ez Language";
      } else if (domainLower.includes("zema") || domainLower.includes("chant")) {
        theologicalDomain = "Liturgical Chant";
      } else if (domainLower.includes("exegesis") || domainLower.includes("bible")) {
        theologicalDomain = "Biblical Exegesis";
      } else if (domainLower.includes("canon") || domainLower.includes("law")) {
        theologicalDomain = "Canon Law";
      }

      return {
        id: c.id,
        courseTitle: c.title,
        courseCode: c.code || `CRS-${c.id.slice(0, 4).toUpperCase()}`,
        category: catName,
        teacherName,
        teacherEmail,
        submittedAt: c.created_at || new Date().toISOString(),
        currentStage,
        assignedGemgamiId: mod?.reviewer?.id || undefined,
        assignedGemgamiName: mod?.reviewer
          ? [mod.reviewer.first_name, mod.reviewer.last_name].filter(Boolean).join(" ")
          : undefined,
        status,
        estimatedCompletion: "Within 3 days",
        revisionsCount: 0,
        theologicalDomain,
        reviewNotes: mod?.review_notes || "Under doctrinal syllabus evaluation.",
      };
    });

    return NextResponse.json({ success: true, data: workflows });
  } catch (error) {
    console.error("Admin Workflow GET error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch workflow data", error: String(error) },
      { status: 500 }
    );
  }
}
