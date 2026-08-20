import { NextRequest, NextResponse } from 'next/server';
import serverAxiosInstance from '@/lib/server-axios';

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const formattedBody = {
      reset_token: body.reset_token || body.resetToken,
      email: body.email,
      otp_code: body.otp_code || body.otp,
      new_password: body.new_password || body.password,
      new_password_confirm: body.new_password_confirm || body.confirmPassword,
    };

    const res = await serverAxiosInstance.post(
      `/auth/password/reset/confirm/`,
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
            'Password reset failed',
          ...res.data,
        },
        { status: res.status },
      );
    }

    return NextResponse.json({ success: true, ...res.data });
  } catch (error: unknown) {
    console.error('Reset password API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
