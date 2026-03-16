import axios, { AxiosError } from 'axios';
import { useAuthStore } from '../store/authStore';
import { isTokenValid } from '../services/authService';
import { apiConfig } from './config';
import { ApiError, getErrorMessage } from './errors';

export const http = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use(
  (config) => {
    const { token } = useAuthStore.getState();

    if (token && isTokenValid(token)) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

function transformError(err: AxiosError): ApiError {
  const response = err.response;
  const data = response?.data as Record<string, unknown> | undefined;
  const status = response?.status;
  const serverMessage = typeof data?.message === 'string' ? data.message : undefined;
  const fallback = status === 404 ? 'Resource not found' : 'Request failed';

  let message = serverMessage ?? err.message ?? fallback;

  if (status === 400 && data?.errors && typeof data.errors === 'object') {
    const parts = Object.entries(data.errors as Record<string, string[]>).map(
      ([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`
    );
    if (parts.length > 0) message = parts.join('; ');
  }
  if (status === 500) message = 'Server error. Please try again later.';
  if (status === 502 || status === 503) message = 'Service temporarily unavailable.';
  if (err.code === 'ECONNABORTED') message = 'Request timed out.';
  if (err.code === 'ERR_NETWORK') message = 'Network error. Check your connection.';

  return new ApiError(message, status, err.code, data as never);
}

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      const { logout } = useAuthStore.getState();
      logout();
      window.location.href = '/login';
      return Promise.reject(new ApiError('Session expired', 401));
    }

    return Promise.reject(transformError(error));
  }
);

export { getErrorMessage };
