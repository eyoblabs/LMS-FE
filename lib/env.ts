export const ENV = {
  jwtCookieName: 'auth_access_token',
  refreshTokenCookieName: 'auth_refresh_token',
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  isProduction: process.env.NODE_ENV === 'production',
};
