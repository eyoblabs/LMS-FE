import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(
      '/auth/password/change/',
      {
        old_password: body.oldPassword || body.old_password,
        new_password: body.newPassword || body.new_password,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    return NextResponse.json(res.data, { status: res.status });
  } catch (error: unknown) {
    console.error('Password change proxy error:', error);
    return NextResponse.json({ error: 'Failed to change password' }, { status: 500 });
  }
}
