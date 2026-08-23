import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

interface BackendDocument {
  id: string;
  title: string;
  author?: string;
  language?: string;
  is_active?: boolean;
  isActive?: boolean;
  file?: string;
  status?: string;
  error_message?: string;
  errorMessage?: string;
  created_at?: string;
  createdAt?: string;
}

const mapDocument = (d: BackendDocument) => ({
  id: d.id,
  title: d.title,
  author: d.author || '',
  language: d.language || 'Amharic',
  isActive: !!(d.isActive ?? d.is_active),
  file: d.file || null,
  status: d.status || 'pending',
  errorMessage: d.errorMessage || d.error_message || '',
  createdAt: d.createdAt ?? d.created_at,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/ai/documents/', {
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
    return NextResponse.json(Array.isArray(items) ? items.map(mapDocument) : []);
  } catch (error: unknown) {
    console.error('Teacher AI Documents API error:', error);
    return NextResponse.json([]);
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();

    if (!formData.get('title')) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    if (!formData.get('file')) {
      return NextResponse.json({ error: 'A PDF or TXT file is required' }, { status: 400 });
    }

    const res = await serverAxiosInstance.post('/ai/documents/', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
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
        { error: firstError || res.data?.detail || 'Failed to upload document' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapDocument(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher AI Upload Document API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
