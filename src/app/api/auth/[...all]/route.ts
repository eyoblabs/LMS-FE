import { cookies } from 'next/headers';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

function parseJsonBody(text: string) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function getTargetPath(pathname: string) {
  const normalized = pathname.replace(/^\/api\/auth/, '') || '/';

  switch (normalized) {
    case '/register':
      return '/api/v1/auth/signup/';
    case '/login':
      return '/api/v1/auth/login/';
    case '/profile':
      return '/api/v1/auth/profile/';
    case '/logout':
      return '/api/v1/auth/logout/';
    case '/verify-otp':
      return '/api/v1/auth/email/verify/';
    case '/resend-otp':
      return '/api/v1/auth/email/resend/';
    case '/social/google':
      return '/api/v1/auth/google/';
    default:
      return `/api/v1/auth${normalized}/`;
  }
}

function transformBody(pathname: string, body: string | null) {
  const parsed = parseJsonBody(body || '{}');
  const normalized = pathname.replace(/^\/api\/auth/, '') || '/';

  if (normalized === '/register' && parsed) {
    const [firstName, ...rest] = (parsed.name || '').trim().split(/\s+/);
    return JSON.stringify({
      ...parsed,
      first_name: firstName || parsed.first_name || '',
      last_name: rest.join(' ') || parsed.last_name || '',
      phone: parsed.phone || undefined,
      password_confirm: parsed.password,
      role: parsed.role || 'student',
      language_preference: parsed.language_preference || 'am',
    });
  }

  if (normalized === '/verify-otp' && parsed) {
    return JSON.stringify({
      ...parsed,
      otp_code: parsed.otp_code || parsed.otp,
    });
  }

  if (normalized === '/social/google' && parsed) {
    return JSON.stringify({
      ...parsed,
      id_token: parsed.idToken || parsed.id_token,
    });
  }

  if (normalized === '/profile' && parsed) {
    const payload = { ...parsed };
    if (payload.phone !== undefined) {
      const trimmed = typeof payload.phone === 'string' ? payload.phone.trim() : payload.phone;
      payload.phone = trimmed ? trimmed : null;
    }
    return JSON.stringify(payload);
  }

  return body;
}

async function proxyAuthRequest(request: Request, method: string) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  console.log(`[CatchAllRoute.${method}] Catch-all route called for: ${pathname}`);
  
  const targetPath = getTargetPath(pathname);
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('auth_access_token')?.value;

  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('content-length');
  headers.set('accept', 'application/json');

  if (accessToken) {
    headers.set('authorization', `Bearer ${accessToken}`);
  }

  const body = method === 'GET' || method === 'HEAD' ? undefined : transformBody(pathname, await request.text());

  if (body && !headers.has('content-type')) {
    headers.set('content-type', 'application/json');
  }

  const response = await fetch(`${BACKEND_URL}${targetPath}`, {
    method,
    headers,
    body,
    redirect: 'manual',
  });

  const responseText = await response.text();
  const contentType = response.headers.get('content-type') || 'application/json';

  const responseJson = responseText ? parseJsonBody(responseText) : null;

  if (responseJson && typeof responseJson === 'object' && 'access' in responseJson && 'refresh' in responseJson) {
    const authCookies = cookies();
    (await authCookies).set('auth_access_token', String(responseJson.access), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    (await authCookies).set('auth_refresh_token', String(responseJson.refresh), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  if (pathname.endsWith('/logout') || targetPath.includes('/logout')) {
    const authCookies = await cookies();
    authCookies.delete('auth_access_token');
    authCookies.delete('auth_refresh_token');
  }

  if (response.status === 204) {
    return new Response(null, {
      status: 204,
      headers: {
        'cache-control': 'no-store',
      },
    });
  }

  return new Response(responseText, {
    status: response.status,
    headers: {
      'content-type': contentType,
      'cache-control': 'no-store',
    },
  });
}

export async function GET(request: Request) {
  return proxyAuthRequest(request, 'GET');
}

export async function POST(request: Request) {
  return proxyAuthRequest(request, 'POST');
}

export async function PATCH(request: Request) {
  return proxyAuthRequest(request, 'PATCH');
}

export async function PUT(request: Request) {
  return proxyAuthRequest(request, 'PUT');
}

export async function DELETE(request: Request) {
  return proxyAuthRequest(request, 'DELETE');
}
