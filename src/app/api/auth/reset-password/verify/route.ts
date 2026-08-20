import { NextRequest, NextResponse } from 'next/server';
import serverAxiosInstance from '@/lib/server-axios';

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const formattedBody = {
      email: body.email,
      otp_code: body.otp_code || body.otp,
    };

    const res = await serverAxiosInstance.post(
      `/auth/password/reset/verify/`,
      formattedBody,
      { validateStatus: () => true },
    );

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        {
          error:
            res.data?.error?.message ||
            res.data?.detail ||
            res.data?.message ||
            'Invalid or expired code',
          ...res.data,
        },
        { status: res.status },
      );
    }

    return NextResponse.json({ success: true, ...res.data });
  } catch (error: unknown) {
    console.error('Reset password verify API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
