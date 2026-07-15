import { NextRequest, NextResponse } from 'next/server';
import { setAuthCookies } from '@/lib/auth-cookies';
import serverAxiosInstance from '@/lib/server-axios';

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const formattedBody = {
      ...body,
      otp_code: body.otp_code || body.otp,
    };

    const res = await serverAxiosInstance.post(`/auth/email/verify/`, formattedBody, {
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        {
          error:
            res.data?.error?.message ||
            res.data?.detail ||
            res.data?.message ||
            'OTP Verification failed',
          ...res.data,
        },
        { status: res.status },
      );
    }

    const { access, refresh } = res.data;
    const response = NextResponse.json({ success: true, ...res.data });

    if (access && refresh) {
      setAuthCookies(response, access, refresh);
    }

    return response;
  } catch (error: unknown) {
    console.error('Verify OTP API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
