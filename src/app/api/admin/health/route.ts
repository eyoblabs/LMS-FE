import { NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const GET = async () => {
  const start = performance.now();
  try {
    const res = await serverAxiosInstance.get('/health/', {
      baseURL: ENV.backendUrl,
      validateStatus: () => true,
    });
    const latencyMs = Math.round(performance.now() - start);
    const body = res.data ?? {};

    return NextResponse.json({
      status: res.status >= 200 && res.status < 300 ? body.status ?? 'ok' : 'degraded',
      services: body.services ?? {},
      latencyMs,
    });
  } catch (error: unknown) {
    console.error('Admin Health API error:', error);
    return NextResponse.json(
      { status: 'degraded', services: { database: 'error', cache: 'error' }, latencyMs: null },
      { status: 200 }
    );
  }
};