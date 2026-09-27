import { NextRequest, NextResponse } from 'next/server';
import serverAxiosInstance from '@/lib/server-axios';

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const [firstName, ...rest] = (body.name || '').trim().split(/\s+/);
    const formattedBody = {
      ...body,
      first_name: firstName || body.first_name || '',
      last_name: rest.join(' ') || body.last_name || '',
      password_confirm: body.password_confirm || body.password,
      role: body.role || 'student',
      language_preference: body.language_preference || 'am',
    };

    const res = await serverAxiosInstance.post(`/auth/signup/`, formattedBody, {
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Signup failed', ...res.data },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, ...res.data });
  } catch (error: unknown) {
    console.error('Signup API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
