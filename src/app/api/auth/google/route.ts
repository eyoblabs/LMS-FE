import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

type GoogleIdTokenPayload = {
  picture?: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  email?: string;
};

type GoogleAuthResponse = Record<string, unknown> & {
  access?: string;
  refresh?: string;
  user?: Record<string, unknown>;
};

const getStringValue = (source: Record<string, unknown> | undefined, keys: string[]) => {
  if (!source) return undefined;

  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value) return value;
  }

  return undefined;
};

function decodeGoogleIdToken(idToken?: string): GoogleIdTokenPayload | null {
  if (!idToken) return null;

  try {
    const payload = idToken.split('.')[1];
    if (!payload) return null;

    const normalizedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = Buffer.from(normalizedPayload, 'base64').toString('utf8');
    return JSON.parse(decoded) as GoogleIdTokenPayload;
  } catch {
    return null;
  }
}

function applyGoogleProfileFallback(
  data: GoogleAuthResponse,
  googleProfile: GoogleIdTokenPayload | null,
) {
  const picture = googleProfile?.picture;
  if (!picture) return data;
  const existingAvatar = getStringValue(data, [
    'avatar',
    'avatar_url',
    'avatarUrl',
    'profile_picture',
    'profilePicture',
    'picture',
  ]);
  const existingUserAvatar = getStringValue(data.user, [
    'avatar',
    'avatar_url',
    'avatarUrl',
    'profile_picture',
    'profilePicture',
    'picture',
  ]);

  return {
    ...data,
    picture: data.picture || picture,
    avatar: existingAvatar || picture,
    avatarUrl: existingAvatar || picture,
    profilePicture: existingAvatar || picture,
    user: data.user
      ? {
          ...data.user,
          picture: data.user.picture || picture,
          avatar: existingUserAvatar || picture,
          avatarUrl: existingUserAvatar || picture,
          profilePicture: existingUserAvatar || picture,
        }
      : data.user,
  };
}

export const POST = async (req: NextRequest) => {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const idTokenValue = body.idToken || body.id_token;
    const idToken = typeof idTokenValue === 'string' ? idTokenValue : undefined;
    const googleProfile = decodeGoogleIdToken(idToken);

    const formattedBody = {
      ...body,
      id_token: idToken,
      picture: body.picture || googleProfile?.picture,
      profile_picture: body.profile_picture || googleProfile?.picture,
      avatar_url: body.avatar_url || googleProfile?.picture,
    };

    const res = await serverAxiosInstance.post(`/auth/google/`, formattedBody, {
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Google Auth failed', ...res.data },
        { status: res.status }
      );
    }

    const data = applyGoogleProfileFallback(res.data as GoogleAuthResponse, googleProfile);
    const { access, refresh } = data;

    const response = NextResponse.json({ success: true, ...data });

    if (access && refresh) {
      response.cookies.set({
        name: ENV.jwtCookieName,
        value: access,
        httpOnly: true,
        secure: ENV.isProduction,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

      response.cookies.set({
        name: ENV.refreshTokenCookieName,
        value: refresh,
        httpOnly: true,
        secure: ENV.isProduction,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch (error: unknown) {
    console.error('Google Auth API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
