import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { parseQueueItem, RawQueueItem } from '@/types/gemgami/queue';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ count: 0, results: [] });
    }

    const { searchParams } = new URL(req.url);
    const params: Record<string, string> = {};

    searchParams.forEach((val, key) => {
      if (val && val !== 'all') params[key] = val;
    });

    const res = await serverAxiosInstance.get('/moderation/queue/', {
      params,
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawResults: RawQueueItem[] = Array.isArray(res.data.results)
        ? res.data.results
        : Array.isArray(res.data)
        ? res.data
        : [];

      return NextResponse.json({
        count: Number(res.data.count ?? rawResults.length),
        results: rawResults.map(parseQueueItem),
      });
    }

    return NextResponse.json({ count: 0, results: [] });
  } catch (error: unknown) {
    console.error('Gemgami Queue proxy error:', error);
    return NextResponse.json({ count: 0, results: [] });
  }
}
