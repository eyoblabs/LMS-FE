import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import {
  parseDashboardData,
  GemgamiDashboardData,
  ActivityPoint,
} from '@/types/gemgami/dashboard';
import { RawQueueItem } from '@/types/gemgami/queue';

export const dynamic = 'force-dynamic';

const EMPTY_DASHBOARD_DATA: GemgamiDashboardData = {
  stats: {
    pendingCount: 0,
    underReviewCount: 0,
    approvedToday: 0,
    rejectedToday: 0,
    urgentCount: 0,
    totalReviewed: 0,
    teacherRequests: 0,
    submittedToday: 0,
  },
  urgentItems: [],
  todaySubmissions: [],
  liveClassRequests: [],
  activity: [
    { day: "Mon", approved: 0, inReview: 0 },
    { day: "Tue", approved: 0, inReview: 0 },
    { day: "Wed", approved: 0, inReview: 0 },
    { day: "Thu", approved: 0, inReview: 0 },
    { day: "Fri", approved: 0, inReview: 0 },
    { day: "Sat", approved: 0, inReview: 0 },
    { day: "Sun", approved: 0, inReview: 0 },
  ],
};

function isToday(dateStr?: string): boolean {
  if (!dateStr) return false;
  try {
    const d = new Date(dateStr);
    const now = new Date();
    return (
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    );
  } catch {
    return false;
  }
}

function computeWeeklyActivity(queueItems: RawQueueItem[]): ActivityPoint[] {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const map: Record<string, { approved: number; inReview: number }> = {
    Mon: { approved: 0, inReview: 0 },
    Tue: { approved: 0, inReview: 0 },
    Wed: { approved: 0, inReview: 0 },
    Thu: { approved: 0, inReview: 0 },
    Fri: { approved: 0, inReview: 0 },
    Sat: { approved: 0, inReview: 0 },
    Sun: { approved: 0, inReview: 0 },
  };

  for (const item of queueItems) {
    const dateStr = item.reviewed_at || item.updated_at || item.created_at;
    if (!dateStr) continue;
    try {
      const d = new Date(dateStr);
      const dayName = days[d.getDay()];
      if (map[dayName]) {
        if (item.status === "approved") {
          map[dayName].approved += 1;
        } else if (item.status === "under_review") {
          map[dayName].inReview += 1;
        }
      }
    } catch {
      // Ignore invalid date
    }
  }

  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => ({
    day,
    approved: map[day].approved,
    inReview: map[day].inReview,
  }));
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json(EMPTY_DASHBOARD_DATA);
    }

    const [dashRes, queueRes, liveRes, teacherRes] = await Promise.all([
      serverAxiosInstance.get('/moderation/dashboard/', {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
      serverAxiosInstance.get('/moderation/queue/', {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
      serverAxiosInstance.get('/virtual-gubae/sessions/', {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
      serverAxiosInstance.get('/moderation/teachers/', {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
    ]);

    const rawQueue: RawQueueItem[] = Array.isArray(queueRes.data)
      ? queueRes.data
      : Array.isArray(queueRes.data?.results)
      ? queueRes.data.results
      : [];

    const rawLive: unknown[] = Array.isArray(liveRes.data)
      ? liveRes.data
      : Array.isArray(liveRes.data?.results)
      ? liveRes.data.results
      : [];

    const rawTeachers: unknown[] = Array.isArray(teacherRes.data)
      ? teacherRes.data
      : Array.isArray(teacherRes.data?.results)
      ? teacherRes.data.results
      : [];

    const activity = computeWeeklyActivity(rawQueue);

    const pendingQueueCount = rawQueue.filter((i) => i.status === "pending").length;
    const underReviewQueueCount = rawQueue.filter((i) => i.status === "under_review").length;
    const submittedTodayCount = rawQueue.filter((i) => isToday(i.created_at)).length;

    const baseData = dashRes.status >= 200 && dashRes.status < 300 && dashRes.data
      ? dashRes.data
      : {};

    const liveClassRequests = Array.isArray(baseData.liveClassRequests) && baseData.liveClassRequests.length > 0
      ? baseData.liveClassRequests
      : rawLive;

    const teacherRequestsCount = Number(
      baseData.stats?.teacherRequests || rawTeachers.length || 0
    );

    const data: GemgamiDashboardData = parseDashboardData({
      ...baseData,
      stats: {
        ...baseData.stats,
        pendingReviews: Number(baseData.stats?.pendingReviews ?? pendingQueueCount),
        underReview: Number(baseData.stats?.underReview ?? underReviewQueueCount),
        submittedToday: Number(baseData.stats?.submittedToday ?? submittedTodayCount),
        teacherRequests: teacherRequestsCount,
        liveClassRequests: rawLive.length,
      },
      liveClassRequests,
      activity,
    });

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error('Gemgami Dashboard proxy error:', error);
    return NextResponse.json(EMPTY_DASHBOARD_DATA);
  }
}
