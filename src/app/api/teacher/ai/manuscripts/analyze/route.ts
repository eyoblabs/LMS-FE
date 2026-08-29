import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const maxDuration = 120; // 2 minutes max duration for OCR + AI analysis

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const image = formData.get('image') as File | null;
    const imageBase64 = formData.get('image_base64') as string | null;

    const backendFormData = new FormData();
    if (image) {
      backendFormData.append('image', image);
    } else if (imageBase64) {
      backendFormData.append('image_base64', imageBase64);
    } else {
      return NextResponse.json({ error: 'image or image_base64 is required' }, { status: 400 });
    }

    const res = await serverAxiosInstance.post('/ai/blueprints/analyze_manuscript/', backendFormData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to analyze manuscript' },
        { status: res.status }
      );
    }

    const d = res.data;
    return NextResponse.json({
      success: !!d.success,
      manuscriptTitle: d.manuscript_title || 'Ancient Ge\'ez Manuscript',
      scriptStyle: d.script_style || 'Classical Ge\'ez',
      geezTranscription: d.geez_transcription || d.raw_extracted_text || '',
      amharicTranslation: d.amharic_translation || '',
      englishTranslation: d.english_translation || '',
      andemtaCommentary: d.andemta_commentary || '',
      theologicalThemes: d.theological_themes || [],
      scriptureCrossRefs: (d.scripture_cross_refs || []).map((s: { reference?: string; text?: string }) => ({
        reference: s.reference || '',
        text: s.text || '',
      })),
      rawExtractedText: d.raw_extracted_text || '',
    });
  } catch (error: unknown) {
    console.error('Teacher AI Manuscript Analyzer error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
