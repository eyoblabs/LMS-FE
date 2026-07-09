import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    
    // Call backend to invalidate token if applicable
    if (token) {
      await serverAxiosInstance.post(`/auth/logout/`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        validateStatus: () => true,
      });
    }

    const response = NextResponse.json({ success: true });
    
    // Clear cookies
    response.cookies.delete(ENV.jwtCookieName);
    response.cookies.delete(ENV.refreshTokenCookieName);

    return response;
  } catch (error: any) {
    console.error('Logout API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
