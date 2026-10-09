import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import { cookies } from 'next/headers';
import { fetchAssignmentById } from '@/lib/assignments/studentAssignmentProxy';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const headers = { Authorization: `Bearer ${token}` };

    // Extract courseId from query params if provided
    const url = new URL(req.url);
    const courseId = url.searchParams.get('courseId');

    const detail = await fetchAssignmentById(id, headers, courseId);

    if (!detail) {
      return NextResponse.json(
        { error: 'Assignment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(detail);
  } catch (error: unknown) {
    console.error('Student Assignment Detail API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch assignment' },
      { status: 500 }
    );
  }
}
