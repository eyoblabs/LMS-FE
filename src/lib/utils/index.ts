import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const FRIENDLY_ERROR_RULES: ReadonlyArray<readonly [RegExp, string]> = [
  [
    /no active account|invalid credentials?|incorrect (?:email|username|password)|wrong (?:email|username|password)|unable to log ?in|authentication failed/i,
    'Incorrect email or password. Please try again.',
  ],
  [
    /e-?mail(?: address)? (?:is )?not verified|unverified e-?mail|verify your e-?mail|confirm your e-?mail/i,
    'Please verify your email address before signing in.',
  ],
  [
    /throttl|too many (?:attempts|requests)|rate ?limit|try again (?:in |later)/i,
    'Too many attempts. Please wait a moment and try again.',
  ],
];

// Messages that carry no useful info for the user — the page-provided default
// reads better than these, so they are skipped.
const GENERIC_ERROR_PATTERN =
  /^(?:sign ?up|log ?in|registration) failed$|^internal server error$|^an error occurred$|^something went wrong$|^request failed with status code \d+$/i;

const toFriendlyMessage = (message: string): string | null => {
  // If the message already includes specific wait/countdown time (e.g. from DRF Throttled),
  // retain that helpful detail instead of stripping it into generic text.
  if (/expected available in|\d+\s*(?:seconds?|minutes?|hours?)/i.test(message) && /throttl|too many|rate ?limit/i.test(message)) {
    return message;
  }

  const isPhoneContext =
    /(?:phone|mobile)/i.test(message) ||
    (typeof window !== 'undefined' && window.location.pathname.includes('/phone'));

  if (/already (?:exists|registered|in use)|unique constraint|duplicate/i.test(message)) {
    return isPhoneContext
      ? 'An account with this phone number is already registered. Try logging in instead.'
      : 'An account with this email is already registered. Try logging in instead.';
  }

  if (/user[-_ ]?not[-_ ]?found|no account found/i.test(message)) {
    return isPhoneContext
      ? 'No account found with this phone number. Please sign up first.'
      : 'No account found with this email. Please sign up first.';
  }

  for (const [pattern, friendly] of FRIENDLY_ERROR_RULES) {
    if (pattern.test(message)) return friendly;
  }
  return null;
};

// Collects every human-readable message from an API error payload, most
// specific first: DRF field errors ({ email: ['...'] }) before envelope
// fields like detail/message/error.
const collectApiErrorMessages = (data: unknown): string[] => {
  if (!data) return [];
  if (typeof data === 'string') {
    // If the server returned an HTML error page (e.g. 404/500), do not display raw HTML in toasts
    if (data.trim().startsWith('<') || data.includes('<!DOCTYPE') || data.includes('<html')) {
      return [];
    }
    return [data];
  }
  if (typeof data !== 'object') return [];

  const record = data as Record<string, unknown>;
  const messages: string[] = [];

  // Support DRF structured error envelopes:
  // { success: false, error: { message: "...", details: ... } }
  if (record.error && typeof record.error === 'object') {
    messages.push(...collectApiErrorMessages(record.error));
  }
  if (record.details && typeof record.details === 'object') {
    messages.push(...collectApiErrorMessages(record.details));
  }

  for (const key of ['message', 'detail', 'non_field_errors']) {
    const value = record[key];
    if (typeof value === 'string' && value) messages.push(value);
  }

  for (const [key, value] of Object.entries(record)) {
    if (['error', 'detail', 'message', 'non_field_errors', 'details', 'success', 'code', 'status_code', 'status'].includes(key)) continue;
    if (Array.isArray(value)) {
      messages.push(...value.filter((v): v is string => typeof v === 'string'));
    } else if (typeof value === 'string' && value) {
      messages.push(value);
    }
  }

  if (typeof record.error === 'string' && record.error) {
    messages.push(record.error);
  }

  return messages.filter(Boolean);
};

export function extractErrorMessage(error: unknown, defaultMessage = 'An error occurred'): string {
  if (!error) return defaultMessage;

  const err = error as {
    response?: { data?: unknown; status?: number };
    code?: unknown;
    status?: number;
    message?: string;
  };

  const status = err.response?.status ?? (typeof err.status === 'number' ? err.status : undefined);

  if (!err.response && (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED')) {
    return 'Unable to reach the server. Please check your internet connection and try again.';
  }

  const candidates = collectApiErrorMessages(err.response?.data);

  if (err.message && typeof err.message === 'string' && !candidates.includes(err.message)) {
    candidates.push(err.message);
  }

  // Handle 429 Too Many Requests explicitly
  if (status === 429) {
    const throttleCandidate = candidates.find((c) =>
      /throttl|too many (?:attempts|requests)|rate ?limit|expected available/i.test(c)
    );
    if (throttleCandidate) {
      return toFriendlyMessage(throttleCandidate) || throttleCandidate;
    }
    return 'Too many attempts. Please wait a moment and try again.';
  }

  for (const candidate of candidates) {
    const friendly = toFriendlyMessage(candidate);
    if (friendly) return friendly;
  }

  const specific = candidates
    .map((candidate) => candidate.trim())
    .find((candidate) => candidate && !GENERIC_ERROR_PATTERN.test(candidate));
  if (specific) return specific;

  if (status && status >= 500) {
    return 'Something went wrong on our end. Please try again in a moment.';
  }

  return defaultMessage;
}
export function normalizeEthiopianPhone(phone: string): string {
  if (!phone) return '';
  let cleaned = phone.trim().replace(/[\s\-\(\)]/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '+251' + cleaned.slice(1);
  } else if (cleaned.startsWith('251')) {
    cleaned = '+' + cleaned;
  } else if ((cleaned.startsWith('9') || cleaned.startsWith('7')) && cleaned.length === 9) {
    cleaned = '+251' + cleaned;
  }
  return cleaned;
}
