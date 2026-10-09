import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Please log in to continue.' }, { status: 401 });
    }

    const body = await req.json();
    console.log('Payment initiate request body:', body);
    
    const res = await serverAxiosInstance.post('/payments/payments/initiate/', body, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    console.log('Payment initiate response status:', res.status, 'data:', res.data);

    if (res.status >= 400) {
      const errMsg = typeof res.data?.error === 'string'
        ? res.data.error
        : res.data?.detail || res.data?.error?.message || 'Payment initiation failed';
      return NextResponse.json({ error: errMsg }, { status: res.status });
    }

    return NextResponse.json(res.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Payment initiation proxy error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
