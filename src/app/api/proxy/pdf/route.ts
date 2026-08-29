import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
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

    const res = await axios.get<ArrayBuffer>(targetUrl, {
      responseType: 'arraybuffer',
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: 'Failed to fetch PDF', status: res.status },
        { status: res.status }
      );
    }

    const buffer = Buffer.from(res.data);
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
