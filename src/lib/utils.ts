import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractErrorMessage(error: any, defaultMessage = 'An error occurred'): string {
  if (!error) return defaultMessage;
  
  const data = error?.response?.data;
  
  if (data) {
    if (typeof data === 'string') return data;
    
    // Check if there's a specific 'error' field (our custom backend format)
    if (data.error) {
      if (typeof data.error === 'string') return data.error;
      if (data.error.message) return data.error.message;
    }
    
    // DRF validation errors usually come as { fieldName: ['Error message'] }
    // e.g. { email: ['User with this email already exists.'] }
    const firstKey = Object.keys(data).find(key => key !== 'error');
    if (firstKey) {
      const fieldError = data[firstKey];
      if (Array.isArray(fieldError) && fieldError.length > 0) {
        return `${firstKey.charAt(0).toUpperCase() + firstKey.slice(1).replace('_', ' ')}: ${fieldError[0]}`;
      } else if (typeof fieldError === 'string') {
        return fieldError;
      }
    }
  }
  
  return error?.message || defaultMessage;
}
