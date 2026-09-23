import axios, { AxiosError } from "axios";

// Client-side axios: uses relative URLs to hit Next.js API routes (the proxy layer).
// These proxy routes (e.g. /api/auth/login) forward requests to the Django backend
// at /api/v1/auth/* via server-axios.ts, handling cookie-based auth along the way.
const axiosInstance = axios.create({
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const data = error.response?.data as Record<string, unknown> | undefined;
    const errorObj = data && typeof data.error === "object" ? (data.error as Record<string, unknown>) : undefined;
    const backendMessage =
      (data && typeof data.error === "string" && data.error) ||
      (data && typeof data.detail === "string" && data.detail) ||
      (errorObj && typeof errorObj.message === "string" && (errorObj.message as string)) ||
      (errorObj && typeof errorObj.detail === "string" && (errorObj.detail as string));
    if (backendMessage && error.message !== backendMessage) {
      error.message = backendMessage;
    }

    const config = error.config as
      | (typeof error.config & { _authRetried?: boolean })
      | undefined;
    const status = error.response?.status;
    const url = config?.url ?? "";

    // Auto-refresh session once on 401 from protected endpoints, then replay.
    // Auth endpoints are excluded so a failed login/refresh never loops.
    const isAuthRoute =
      url.includes("/api/auth/refresh") ||
      url.includes("/api/auth/login") ||
      url.includes("/api/auth/logout") ||
      url.includes("/api/auth/signup") ||
      url.includes("/api/auth/google");

    if (status === 401 && config && !config._authRetried && !isAuthRoute) {
      config._authRetried = true;

      // Single-flight: concurrent 401s share one refresh call.
      refreshOnce();

      try {
        await refreshPromise;
        return axiosInstance.request(config);
      } catch {
        // Refresh failed — surface the original 401 (guard signs the user out).
      }
    }

    return Promise.reject(error);
  }
);

let refreshPromise: Promise<void> = Promise.resolve();

function refreshOnce(): Promise<void> {
  if (refreshPromiseSettled) return refreshPromise;
  refreshPromiseSettled = true;
  refreshPromise = axios
    .post("/api/auth/refresh")
    .then(() => undefined)
    .finally(() => {
      // Allow the next expiry window to trigger a fresh refresh.
      setTimeout(() => {
        refreshPromiseSettled = false;
      }, 250);
    });
  return refreshPromise;
}

let refreshPromiseSettled = false;

export default axiosInstance;
