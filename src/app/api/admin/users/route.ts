import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { extractErrorMessage, normalizeEthiopianPhone } from '@/lib/utils';

const generateTemporaryCredential = (): string => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*';
  const randomBytes = crypto.randomBytes(24);
  let token = '';
  for (let i = 0; i < randomBytes.length; i++) {
    token += alphabet[randomBytes[i] % alphabet.length];
  }
  return token;
};

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { searchParams } = req.nextUrl;
    const requestedRole = searchParams.get('role') || 'student';
    const role = requestedRole === 'gemgami' ? 'committee' : requestedRole;
    const page = searchParams.get('page') || '1';
    const pageSize = searchParams.get('page_size') || '10';
    const q = searchParams.get('q') || '';
    const isActive = searchParams.get('is_active');
    const isApprovedTeacher = searchParams.get('is_approved_teacher');
    const isAiApproved = searchParams.get('is_ai_approved');
    const aiPending = searchParams.get('ai_pending');

    const params: Record<string, string> = { role, page, page_size: pageSize };
    if (q) params.q = q;
    if (isActive !== null && isActive !== undefined && isActive !== '') params.is_active = isActive;
    if (isApprovedTeacher !== null && isApprovedTeacher !== undefined && isApprovedTeacher !== '') {
      params.is_approved_teacher = isApprovedTeacher;
    }
    if (isAiApproved !== null && isAiApproved !== undefined && isAiApproved !== '') {
      params.is_ai_approved = isAiApproved;
    }
    if (aiPending !== null && aiPending !== undefined && aiPending !== '') {
      params.ai_pending = aiPending;
    }

    const res = await serverAxiosInstance.get('/auth/users/', {
      headers: { Authorization: `Bearer ${token}` },
      params,
      validateStatus: () => true,
    });

    if (res.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (res.status < 200 || res.status >= 300) {
      const error = extractErrorMessage({ response: res }, 'Failed to fetch users');
      return NextResponse.json({ error }, { status: res.status });
    }
    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Admin Users API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const requestedRole = body.role || 'committee';
    const role = requestedRole === 'gemgami' ? 'committee' : requestedRole;

    const [firstName, ...rest] = (body.name || '').trim().split(/\s+/);
    const tempPasswordProvided = Boolean(
      body.temp_password_provided ?? body.tempPasswordProvided ?? body.tempPassword ?? true
    );
    const initialCredential = body.tempPassword || body.password || generateTemporaryCredential();
    const cleanedPhone = body.phone ? normalizeEthiopianPhone(body.phone) : '';

    const formattedBody: Record<string, unknown> = {
      email: body.email,
      first_name: firstName || body.first_name || 'Staff',
      last_name: rest.join(' ') || body.last_name || firstName || 'Member',
      password: initialCredential,
      password_confirm: body.password_confirm || initialCredential,
      role,
      language_preference: body.language_preference || 'am',
      temp_password_provided: tempPasswordProvided,
    };
    if (cleanedPhone) formattedBody.phone = cleanedPhone;

    const res = await serverAxiosInstance.post('/auth/users/', formattedBody, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (res.status < 200 || res.status >= 300) {
      let errorMsg = extractErrorMessage({ response: res }, 'Failed to create user');
      const payloadStr = JSON.stringify(res.data || '');
      if (/already (?:exists|registered|in use)|unique/i.test(payloadStr) || /already registered/i.test(errorMsg)) {
        errorMsg = `An account with ${body.email} is already registered. Please change the email or promote the existing account.`;
      }
      return NextResponse.json({ error: errorMsg, success: false }, { status: res.status });
    }

    return NextResponse.json(res.data, { status: 201 });
  } catch (error: unknown) {
    console.error('Admin Users create API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

