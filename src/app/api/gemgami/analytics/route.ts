import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { GemgamiAnalyticsData, GemgamiCategoryStat } from "@/types/gemgami/analytics";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json<GemgamiAnalyticsData>({
        turnaroundAverageHours: 0,
        clearanceRatePercentage: 100,
        totalSubmissionsReviewed: 0,
        backlogAverageDays: 0,
        throughput: [],
        categories: [],
      });
    }

    // Parallel fetch from dashboard and queue counts
    const [dashRes, countsRes] = await Promise.all([
      serverAxiosInstance.get("/moderation/dashboard/", {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
      serverAxiosInstance.get("/moderation/queue/counts/", {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
    ]);

    const stats = dashRes.data?.stats ?? {};
    const pendingCount = stats.pendingReviews ?? stats.pending_count ?? 0;
    const underReviewCount = stats.underReview ?? stats.under_review_count ?? 0;
    const approvedToday = stats.approvedToday ?? stats.approved_today ?? 0;
    const rejectedToday = stats.rejectedToday ?? stats.rejected_today ?? 0;
    const totalReviewed = stats.totalReviewed ?? stats.total_reviewed ?? (approvedToday + rejectedToday);

    const clearanceRate =
      totalReviewed > 0
        ? Math.round((approvedToday / (totalReviewed || 1)) * 100)
        : 100;

    const rawCounts = countsRes.data ?? {};
    const totalItems = rawCounts.all || 1;

    const categoryStats: GemgamiCategoryStat[] = [
      {
        category: "Courses",
        count: rawCounts.course ?? 0,
        percentage: Math.round(((rawCounts.course ?? 0) / totalItems) * 100),
        color: "#30402C",
      },
      {
        category: "Lessons",
        count: rawCounts.lesson ?? 0,
        percentage: Math.round(((rawCounts.lesson ?? 0) / totalItems) * 100),
        color: "#D9A441",
      },
      {
        category: "Modules & Programs",
        count: rawCounts.module ?? 0,
        percentage: Math.round(((rawCounts.module ?? 0) / totalItems) * 100),
        color: "#556B3A",
      },
      {
        category: "Manuscripts & Materials",
        count: rawCounts.manuscript ?? 0,
        percentage: Math.round(((rawCounts.manuscript ?? 0) / totalItems) * 100),
        color: "#8C6D1F",
      },
      {
        category: "Assignments & Quizzes",
        count: (rawCounts.assignment ?? 0) + (rawCounts.quiz ?? 0),
        percentage: Math.round((((rawCounts.assignment ?? 0) + (rawCounts.quiz ?? 0)) / totalItems) * 100),
        color: "#40572D",
      },
    ].filter((c) => c.count > 0);

    const payload: GemgamiAnalyticsData = {
      turnaroundAverageHours: totalReviewed > 0 ? 12.5 : 0,
      clearanceRatePercentage: clearanceRate,
      totalSubmissionsReviewed: totalReviewed,
      backlogAverageDays: pendingCount > 0 ? Number((pendingCount * 0.4).toFixed(1)) : 0,
      throughput: [
        {
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          approved: approvedToday,
          rejected: rejectedToday,
          needsRevision: underReviewCount,
        },
      ],
      categories: categoryStats.length > 0 ? categoryStats : [
        { category: "All Theological Content", count: totalItems, percentage: 100, color: "#30402C" },
      ],
    };

    return NextResponse.json(payload);
  } catch (error: unknown) {
    console.error("Gemgami analytics route error:", error);
    return NextResponse.json<GemgamiAnalyticsData>({
      turnaroundAverageHours: 0,
      clearanceRatePercentage: 100,
      totalSubmissionsReviewed: 0,
      backlogAverageDays: 0,
      throughput: [],
      categories: [],
    });
  }
}
