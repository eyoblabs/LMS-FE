import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

interface BackendModerationItem {
  id: string;
  content_type?: number;
  contentType?: number;
  content_type_name?: string;
  contentTypeName?: string;
  object_id?: string;
  objectId?: string;
  status?: string;
  requester?: string;
  requester_name?: string;
  requesterName?: string;
  reviewer?: string;
  reviewer_name?: string;
  reviewerName?: string;
  digital_signature?: string;
  digitalSignature?: string;
  review_notes?: string;
  reviewNotes?: string;
  reviewed_at?: string;
  reviewedAt?: string;
  created_at?: string;
  createdAt?: string;
}

const mapItem = (i: BackendModerationItem) => ({
  id: i.id,
  contentType: i.contentType ?? i.content_type,
  contentTypeName: i.contentTypeName || i.content_type_name || 'content',
  objectId: i.objectId ?? i.object_id,
  status: i.status || 'pending',
  requester: i.requester,
  requesterName: i.requesterName || i.requester_name || 'User',
  reviewer: i.reviewer,
  reviewerName: i.reviewerName ?? i.reviewer_name,
  digitalSignature: i.digitalSignature ?? i.digital_signature,
  reviewNotes: i.reviewNotes || i.review_notes || '',
  reviewedAt: i.reviewedAt ?? i.reviewed_at,
  createdAt: i.createdAt ?? i.created_at,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/moderation/queue/', {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json([]);
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items.map(mapItem) : []);
  } catch (error: unknown) {
    console.error('Teacher Moderation API error:', error);
    return NextResponse.json([]);
  }
};

const CONTENT_TYPE_IDS: Record<string, number> = {
  course: 9,
  lesson: 12,
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    const contentTypeValue = body?.content_type ?? body?.contentType;
    const contentType = typeof contentTypeValue === 'number'
      ? contentTypeValue
      : CONTENT_TYPE_IDS[String(contentTypeValue || '')];

    if (!contentType) {
      return NextResponse.json(
        { error: 'Unsupported content type for moderation review' },
        { status: 400 }
      );
    }

    const res = await serverAxiosInstance.post(
      '/moderation/queue/',
      { content_type: contentType, object_id: body?.object_id ?? body?.objectId },
      { headers: { 'Authorization': `Bearer ${token}` }, validateStatus: () => true }
    );

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.detail || 'Failed to submit for moderation' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapItem(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Moderation API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
