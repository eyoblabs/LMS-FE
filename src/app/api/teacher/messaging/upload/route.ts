import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { uploadToR2, getR2Config } from '@/lib/r2';
import crypto from 'crypto';

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    // Direct Cloudflare R2 upload
    const r2Config = getR2Config();
    if (r2Config) {
      try {
        const buffer = Buffer.from(await file.arrayBuffer());
        const originalName = file.name || 'file';
        const ext = originalName.includes('.') ? originalName.split('.').pop() : '';
        const uniqueId = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
        const fileName = ext ? `messaging/${uniqueId}.${ext}` : `messaging/${uniqueId}`;

        const contentType = file.type || 'application/octet-stream';
        const r2Url = await uploadToR2(buffer, fileName, contentType);

        if (r2Url) {
          return NextResponse.json(
            {
              url: r2Url,
              previousUrl: r2Url,
              key: fileName,
              fileName: originalName,
              fileSize: file.size,
              fileType: contentType,
            },
            { status: 201 }
          );
        }
      } catch (r2Err) {
        console.error('Cloudflare R2 direct upload failed, falling back to backend:', r2Err);
      }
    }

    // Fallback: proxy to backend storage if R2 is not configured
    const fallbackFormData = new FormData();
    fallbackFormData.append('file', file);
    const res = await serverAxiosInstance.post('/messaging/upload/', fallbackFormData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.error || 'Upload failed' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error) {
    console.error('Messaging upload API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
