/**
 * API configuration for TALIA TRANS Admin.
 * Values are read from environment variables at build time.
 */

export const apiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'https://api.taliatrans.com',
  timeout: 15000,
  mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN ?? '',
  env: (import.meta.env.VITE_APP_ENV ?? 'development') as 'development' | 'staging' | 'production',
} as const;

export const isDevelopment = apiConfig.env === 'development';
export const isProduction = apiConfig.env === 'production';
