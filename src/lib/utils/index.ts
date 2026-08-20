import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractErrorMessage(error: unknown, defaultMessage = 'An error occurred'): string {
  if (!error) return defaultMessage;

  const err = error as { response?: { data?: unknown }; message?: unknown };
  const data = err?.response?.data;

  if (data) {
    if (typeof data === 'string') return data;

    const dataRecord = data as Record<string, unknown>;

    // Check if there's a specific 'error' field (our custom backend format)
    if (dataRecord.error) {
      if (typeof dataRecord.error === 'string') return dataRecord.error;
      const errorMessage = (dataRecord.error as { message?: unknown })?.message;
      if (typeof errorMessage === 'string') return errorMessage;
    }

    // DRF validation errors usually come as { fieldName: ['Error message'] }
    // e.g. { email: ['User with this email already exists.'] }
    const firstKey = Object.keys(dataRecord).find(key => key !== 'error');
    if (firstKey) {
      const fieldError = dataRecord[firstKey];
      if (Array.isArray(fieldError) && fieldError.length > 0) {
        return `${firstKey.charAt(0).toUpperCase() + firstKey.slice(1).replace('_', ' ')}: ${fieldError[0]}`;
      } else if (typeof fieldError === 'string') {
        return fieldError;
      }
    }
  }

  return typeof err?.message === 'string' ? err.message : defaultMessage;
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
