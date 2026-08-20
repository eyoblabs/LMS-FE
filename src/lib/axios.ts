import axios, { AxiosError } from 'axios';

// Client-side axios: uses relative URLs to hit Next.js API routes (the proxy layer).
// These proxy routes (e.g. /api/auth/login) forward requests to the Django backend
// at /api/v1/auth/* via server-axios.ts, handling cookie-based auth along the way.
const axiosInstance = axios.create({
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const data = error.response?.data as Record<string, unknown> | undefined;
    const backendMessage =
      (data && typeof data.error === 'string' && data.error) ||
      (data && typeof data.detail === 'string' && data.detail);
    if (backendMessage && error.message !== backendMessage) {
      error.message = backendMessage;
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
