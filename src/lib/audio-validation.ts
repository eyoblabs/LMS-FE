import { z } from 'zod';

/** Voice feedback is short-form; anything larger is a mistake or an attack. */
export const AUDIO_MAX_BYTES = 25 * 1024 * 1024;

/**
 * Browsers report MediaRecorder output as `audio/webm;codecs=opus`, so the
 * MIME must be compared with its parameters stripped.
 */
const normalizeMime = (type: string): string => type.split(';')[0].trim().toLowerCase();

const AUDIO_MIME_ALLOWLIST = new Set([
  'audio/webm',
  'audio/ogg',
  'audio/opus',
  'audio/mpeg',
  'audio/mp3',
  'audio/mp4',
  'audio/x-m4a',
  'audio/wav',
  'audio/x-wav',
  'audio/wave',
  'audio/aac',
  'audio/flac',
  'audio/x-flac',
]);

/** Fallback for browsers that report an empty `File.type`. */
const AUDIO_EXTENSION_ALLOWLIST = new Set([
  'webm',
  'ogg',
  'oga',
  'opus',
  'mp3',
  'm4a',
  'mp4',
  'wav',
  'flac',
  'aac',
]);

const extensionOf = (name: string): string => {
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot + 1).toLowerCase();
};

export type AudioUploadRejection = {
  field: string;
  code: 'audioMissing' | 'audioTooLarge' | 'audioUnsupportedType' | 'audioEmpty';
};

/**
 * Client-side `accept="audio/*"` is advisory only, so the proxy re-checks the
 * upload. A file is accepted on a MIME allowlist match, or on an allowlisted
 * extension when the browser gave us no MIME at all. A present-but-wrong MIME
 * is never rescued by the extension.
 */
export const validateAudioUpload = (file: File | null | undefined): AudioUploadRejection | null => {
  if (!file) return null;

  if (file.size === 0) {
    return { field: 'feedback_audio_file', code: 'audioEmpty' };
  }

  if (file.size > AUDIO_MAX_BYTES) {
    return { field: 'feedback_audio_file', code: 'audioTooLarge' };
  }

  const mime = normalizeMime(file.type);
  if (mime) {
    return AUDIO_MIME_ALLOWLIST.has(mime) ? null : { field: 'feedback_audio_file', code: 'audioUnsupportedType' };
  }

  return AUDIO_EXTENSION_ALLOWLIST.has(extensionOf(file.name))
    ? null
    : { field: 'feedback_audio_file', code: 'audioUnsupportedType' };
};

export const audioFeedbackFieldsSchema = z.object({
  submission: z.string().trim().min(1),
  grade: z.coerce.number().min(0).max(100).optional(),
  notes: z.string().max(5000).optional(),
});

export type AudioFeedbackFields = z.infer<typeof audioFeedbackFieldsSchema>;
