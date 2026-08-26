import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';

export const GET = async (req: NextRequest) => {
  const url = req.nextUrl.searchParams.get('url');
  if (!url) {
    return NextResponse.json({ error: 'Missing url param' }, { status: 400 });
  }

  try {
    // Relative media paths resolve against the backend; absolute https URLs
    // (e.g. Cloudflare R2 presigned links) pass through untouched.
    const targetUrl = url.startsWith('/')
      ? `${ENV.backendUrl}${url}`
      : url;

    if (!/^https?:\/\//i.test(targetUrl)) {
      return NextResponse.json({ error: 'Invalid url param' }, { status: 400 });
    }

    const res = await fetch(targetUrl);
    if (!res.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch PDF', status: res.status },
        { status: res.status }
      );
    }
    const buffer = await res.arrayBuffer();
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Length': String(buffer.byteLength),
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err: unknown) {
    console.error('PDF Proxy error:', err);
    return NextResponse.json({ error: 'Proxy error' }, { status: 500 });
  }
};
