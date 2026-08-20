export const firstFieldError = (data: unknown): string | null => {
  if (typeof data !== 'object' || data === null) return null;
  const value = Object.values(data).find((v) => Array.isArray(v) && v[0]);
  const first = Array.isArray(value) && value.length > 0 ? value[0] : null;
  return typeof first === 'string' ? first : null;
}
