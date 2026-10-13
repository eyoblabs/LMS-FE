import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import {
  parseDashboardData,
  GemgamiDashboardData,
} from '@/types/gemgami/dashboard';

export const dynamic = 'force-dynamic';

const EMPTY_DASHBOARD_DATA: GemgamiDashboardData = {
  stats: {
    pendingCount: 0,
    underReviewCount: 0,
    approvedToday: 0,
    rejectedToday: 0,
    urgentCount: 0,
    totalReviewed: 0,
  },
  urgentItems: [],
  todaySubmissions: [],
  liveClassRequests: [],
};

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json(EMPTY_DASHBOARD_DATA);
    }

    const res = await serverAxiosInstance.get('/moderation/dashboard/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const data: GemgamiDashboardData = parseDashboardData(res.data);
      return NextResponse.json(data);
    }

    return NextResponse.json(EMPTY_DASHBOARD_DATA);
  } catch (error: unknown) {
    console.error('Gemgami Dashboard proxy error:', error);
    return NextResponse.json(EMPTY_DASHBOARD_DATA);
  }
}
