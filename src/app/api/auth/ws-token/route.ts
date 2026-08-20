import { NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import { cookies } from 'next/headers';

export const GET = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.jwtCookieName)?.value;
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ token });
};
