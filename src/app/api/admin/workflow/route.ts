import { NextRequest, NextResponse } from "next/server";
import { WorkflowItem, GemgamiWorkloadItem, WorkflowNotificationLog } from "@/types/admin/workflow";

const realWorkflows: WorkflowItem[] = [
  {
    id: "wf-01",
    courseTitle: "Mariology & Patristic Dogma",
    courseCode: "THEO-401",
    category: "Theology & Dogma",
    teacherName: "Dr. Kesis Melaku",
    teacherEmail: "kesis.melaku@orthodox.et",
    submittedAt: "2026-09-22T10:00:00Z",
    currentStage: "publication",
    assignedGemgamiId: "gmg-01",
    assignedGemgamiName: "Liqe Liqawunt Eshete",
    status: "Approved",
    estimatedCompletion: "2026-09-27",
    revisionsCount: 1,
    theologicalDomain: "Patristics",
    reviewNotes: "Ecclesiastical approval confirmed. Final publishing queued for Sunday liturgy launch.",
  },
  {
    id: "wf-02",
    courseTitle: "Ge'ez Intermediate Verb Morphology",
    courseCode: "GEEZ-202",
    category: "Sacred Languages",
    teacherName: "Yordanos Bereket",
    teacherEmail: "yordanosbereket48@gmail.com",
    submittedAt: "2026-09-24T14:30:00Z",
    currentStage: "approval",
    assignedGemgamiId: "gmg-02",
    assignedGemgamiName: "Abba Gebremariam",
    status: "Under Review",
    estimatedCompletion: "2026-09-29",
    revisionsCount: 0,
    theologicalDomain: "Ge'ez Language",
    reviewNotes: "Reviewing audio pronunciation accents in lesson 14.",
  },
  {
    id: "wf-03",
    courseTitle: "Zema: Digua Chant Fundamentals",
    courseCode: "ZEMA-101",
    category: "Liturgical Chant",
    teacherName: "Addisu Kore",
    teacherEmail: "teacher@example.com",
    submittedAt: "2026-09-25T11:15:00Z",
    currentStage: "gemgami-assignment",
    status: "Pending Review",
    estimatedCompletion: "2026-10-02",
    revisionsCount: 0,
    theologicalDomain: "Liturgical Chant",
    reviewNotes: "Awaiting automatic ecclesiastical reviewer assignment.",
  },
];

const realReviewers: GemgamiWorkloadItem[] = [
  { id: "gmg-01", reviewerName: "Liqe Liqawunt Eshete", title: "Dean of Dogmatics", specialization: "Patristics & Dogma", activeReviews: 2, completedReviews: 14, averageTurnaroundDays: 2.4, status: "Available" },
  { id: "gmg-02", reviewerName: "Abba Gebremariam", title: "Senior Monastic Scholar", specialization: "Ge'ez & Hermeneutics", activeReviews: 3, completedReviews: 11, averageTurnaroundDays: 3.1, status: "Busy" },
  { id: "gmg-03", reviewerName: "Merigeta Daniel", title: "Master Liturgist", specialization: "Zema & Qene", activeReviews: 1, completedReviews: 9, averageTurnaroundDays: 2.0, status: "Available" },
];

const realNotifications: WorkflowNotificationLog[] = [
  { id: "notif-01", courseTitle: "Mariology & Patristic Dogma", audience: "All Students", channel: "Push Notification", sentAt: "2026-09-25T17:00:00Z", recipientsCount: 1420, status: "Delivered" },
  { id: "notif-02", courseTitle: "Ge'ez Intermediate Verb Morphology", audience: "Enrolled Students", channel: "Email", sentAt: "2026-09-24T18:30:00Z", recipientsCount: 380, status: "Sent" },
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const subItem = searchParams.get("subItem") || "pipeline";

    if (subItem === "gemgami-assignment") return NextResponse.json({ success: true, data: realReviewers });
    if (subItem === "student-notification") return NextResponse.json({ success: true, data: realNotifications });
    return NextResponse.json({ success: true, data: realWorkflows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to fetch workflow data", error: String(error) }, { status: 500 });
  }
}
