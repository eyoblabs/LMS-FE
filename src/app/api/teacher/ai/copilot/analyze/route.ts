import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const maxDuration = 45;

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    const res = await serverAxiosInstance.post('/ai/blueprints/copilot_analyze/', body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to analyze live stream' },
        { status: res.status }
      );
    }

    const d = res.data;
    const rawScriptures = d.scripturePopups || d.scripture_popups || [];
    const rawPatristic = d.patristicSources || d.patristic_sources || [];
    const rawClusters = d.questionClusters || d.question_clusters || [];

    return NextResponse.json({
      scripturePopups: rawScriptures.map((s: { reference?: string; text?: string; relevance?: string }) => ({
        reference: s.reference || '',
        text: s.text || '',
        relevance: s.relevance || '',
      })),
      patristicSources: rawPatristic.map((p: { fatherName?: string; father_name?: string; book?: string; quote?: string }) => ({
        fatherName: p.fatherName || p.father_name || '',
        book: p.book || '',
        quote: p.quote || '',
      })),
      questionClusters: rawClusters.map((q: { theme?: string; questionCount?: number; question_count?: number; sampleQuestions?: string[]; sample_questions?: string[]; suggestedTalkingPoints?: string; suggested_talking_points?: string }) => ({
        theme: q.theme || '',
        questionCount: q.questionCount || q.question_count || 1,
        sampleQuestions: q.sampleQuestions || q.sample_questions || [],
        suggestedTalkingPoints: q.suggestedTalkingPoints || q.suggested_talking_points || '',
      })),
    });
  } catch (error: unknown) {
    console.error('Teacher AI Live Co-Pilot API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
