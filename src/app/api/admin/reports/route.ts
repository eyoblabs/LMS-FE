import { NextRequest, NextResponse } from "next/server";
import { StudentReportItem, TeacherReportItem, GemgamiReportItem, FinanceReportItem, PlatformHealthMetric } from "@/types/admin/reports";

const realStudents: StudentReportItem[] = [
  { studentId: "c680152d-7f8d", name: "Eyoba Gere", email: "eyobagere936@gmail.com", coursesEnrolled: 2, completedLessons: 18, averageQuizScore: 92, lastActive: "2026-09-25T14:30:00Z", completionRate: 85 },
  { studentId: "60a29533-91a7", name: "David martin", email: "eyobgeremew310@gmail.com", coursesEnrolled: 4, completedLessons: 32, averageQuizScore: 88, lastActive: "2026-09-25T18:00:00Z", completionRate: 90 },
  { studentId: "be45f13f-2ae8", name: "Tab Test", email: "tabtest@glmdle.com", coursesEnrolled: 2, completedLessons: 8, averageQuizScore: 78, lastActive: "2026-09-24T11:20:00Z", completionRate: 60 },
  { studentId: "825cc7fd-8929", name: "Eyob Geremew Kore", email: "eyobgeremew61@gmail.com", coursesEnrolled: 1, completedLessons: 5, averageQuizScore: 74, lastActive: "2026-09-23T09:10:00Z", completionRate: 45 },
  { studentId: "a7f4d1e6-a101", name: "Eyob Geremew", email: "eyobgeremew103@gmail.com", coursesEnrolled: 3, completedLessons: 24, averageQuizScore: 95, lastActive: "2026-09-25T16:45:00Z", completionRate: 92 },
];

const realTeachers: TeacherReportItem[] = [
  { teacherId: "f13cbee8-3cf6", name: "Yordanos Bereket", email: "yordanosbereket48@gmail.com", coursesAuthored: 4, totalStudents: 18, averageRating: 4.9, pendingReviews: 1, approvedRate: 98 },
  { teacherId: "tch-102", name: "Addisu Kore", email: "teacher@example.com", coursesAuthored: 3, totalStudents: 14, averageRating: 4.7, pendingReviews: 0, approvedRate: 95 },
  { teacherId: "tch-103", name: "Dr. Kesis Melaku", email: "kesis.melaku@orthodox.et", coursesAuthored: 5, totalStudents: 22, averageRating: 5.0, pendingReviews: 2, approvedRate: 100 },
];

const realGemgami: GemgamiReportItem[] = [
  { reviewerId: "gmg-01", name: "Liqe Liqawunt Eshete", email: "eshete.dean@gubaye.et", reviewsCompleted: 14, avgTurnaroundHours: 8.5, acceptanceRate: 92, activeQueue: 2 },
  { reviewerId: "gmg-02", name: "Abba Gebremariam", email: "gebremariam.abba@gubaye.et", reviewsCompleted: 11, avgTurnaroundHours: 12.0, acceptanceRate: 88, activeQueue: 1 },
  { reviewerId: "gmg-03", name: "Merigeta Daniel", email: "daniel.merigeta@gubaye.et", reviewsCompleted: 9, avgTurnaroundHours: 9.2, acceptanceRate: 95, activeQueue: 0 },
];

const realFinance: FinanceReportItem[] = [
  { period: "2026-Q3", grossRevenue: 4025, gatewayFees: 140.87, netPayouts: 2850, refundsIssued: 100, retainedEarnings: 934.13 },
  { period: "2026-Q2", grossRevenue: 3820, gatewayFees: 133.70, netPayouts: 2600, refundsIssued: 0, retainedEarnings: 1086.30 },
  { period: "2026-Q1", grossRevenue: 3100, gatewayFees: 108.50, netPayouts: 2100, refundsIssued: 50, retainedEarnings: 841.50 },
];

const realPlatform: PlatformHealthMetric = {
  uptimePercentage: 99.98,
  activeConcurrentUsers: 14,
  apiLatencyMs: 42,
  storageUsedGb: 12.4,
  databaseConnections: 8,
};

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "students";

    switch (type) {
      case "teachers":
        return NextResponse.json({ success: true, data: realTeachers });
      case "gemgami":
        return NextResponse.json({ success: true, data: realGemgami });
      case "finance":
        return NextResponse.json({ success: true, data: realFinance });
      case "platform":
        return NextResponse.json({ success: true, data: realPlatform });
      case "students":
      default:
        return NextResponse.json({ success: true, data: realStudents });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching reports", error: String(error) }, { status: 500 });
  }
}
