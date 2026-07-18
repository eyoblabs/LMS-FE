import axios from 'axios';

// Client-side axios: uses relative URLs to hit Next.js API routes (the proxy layer).
// These proxy routes (e.g. /api/auth/login) forward requests to the Django backend
// at /api/v1/auth/* via server-axios.ts, handling cookie-based auth along the way.
const axiosInstance = axios.create({
  withCredentials: true,
});

export default axiosInstance;
