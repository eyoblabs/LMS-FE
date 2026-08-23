import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { LiveClass } from '@/types/teacher';

const DEFAULT_DURATION_MINUTES = 90;

interface BackendLiveSession {
  id: string;
  title: string;
  course: string;
  scheduledAt?: string | null;
  status?: string | null;
  hlsStreamUrl?: string | null;
  webrtcRoomId?: string | null;
  attendees?: { initials: string; avatarUrl?: string }[] | null;
}

const mapLiveClass = (item: BackendLiveSession): LiveClass => {
  const rawStatus = item.status ?? 'scheduled';
  return {
    id: item.id,
    title: item.title,
    courseId: item.course,
    scheduledAt: item.scheduledAt ?? '',
    durationMinutes: DEFAULT_DURATION_MINUTES,
    status: (rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1)) as LiveClass['status'],
    meetingLink: item.hlsStreamUrl || item.webrtcRoomId || undefined,
    attendees: item.attendees || undefined,
  };
};

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/virtual-gubae/sessions/', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to fetch live classes' },
        { status: res.status }
      );
    }

    const data = res.data;
    // The backend list can repeat a session when its queryset joins a
    // multi-row relation (attendees) without distinct() — dedupe by id.
    const seenIds = new Set<string>();
    const results = (data?.results || []).filter((item: BackendLiveSession) => {
      if (seenIds.has(item.id)) return false;
      seenIds.add(item.id);
      return true;
    }).map(mapLiveClass);
    return NextResponse.json({
      ...data,
      results,
    });
  } catch (error: unknown) {
    console.error('Teacher Live Classes API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post('/virtual-gubae/sessions/', body, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to create live class' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapLiveClass(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Live Class API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
