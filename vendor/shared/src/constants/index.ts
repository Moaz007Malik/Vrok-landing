export const APP_NAME = 'Vrok';
export const APP_SLUG = 'vrok';
export const APP_VERSION = '0.1.0';

/** API versioning */
export const API_VERSION = 'v1';
export const API_PREFIX = `/api/${API_VERSION}`;

/** Auth */
export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60; // 15 min
export const REFRESH_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 days
export const EMAIL_VERIFY_TTL_SECONDS = 24 * 60 * 60;
export const PASSWORD_RESET_TTL_SECONDS = 60 * 60;

/** Licensing */
export const DEFAULT_OFFLINE_GRACE_DAYS = 7;
export const LICENSE_VALIDATE_INTERVAL_HOURS = 24;
export const MAX_DEVICES_FREE = 1;
export const MAX_DEVICES_PRO = 3;
export const MAX_DEVICES_ENTERPRISE = 10;

/** Sync */
export const DEFAULT_SYNC_INTERVAL_MINUTES = 15;
export const SYNC_RETRY_BACKOFF_MS = [1000, 5000, 15000, 60000] as const;

/** Upload queue */
export const MAX_UPLOAD_RETRIES = 3;
export const UPLOAD_CHUNK_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_CONCURRENT_UPLOADS = 2;

/** Rate limiting (production defaults; backend raises these in development) */
export const RATE_LIMIT_WINDOW_MS = 60_000;
export const RATE_LIMIT_MAX_REQUESTS = 100;
export const RATE_LIMIT_AUTH_MAX = 30;

/** Pagination defaults */
export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_LIMIT = 20;
export const MAX_PAGE_LIMIT = 100;

/** Social platforms */
export const SUPPORTED_PLATFORMS = [
  'youtube',
  'facebook',
  'instagram',
  'tiktok',
  'twitter',
  'linkedin',
  'threads',
  'pinterest',
] as const;

/** Socket.io events */
export const SOCKET_EVENTS = {
  CONNECT: 'connection',
  DISCONNECT: 'disconnect',
  SYNC_UPDATE: 'sync:update',
  NOTIFICATION: 'notification:new',
  ANNOUNCEMENT: 'announcement:new',
  LICENSE_UPDATE: 'license:update',
  SUBSCRIPTION_UPDATE: 'subscription:update',
  UPLOAD_STATUS: 'upload:status',
} as const;

/** Feature flag keys */
export const FEATURE_FLAGS = {
  FOLDER_WATCHING: 'folder_watching',
  SCHEDULING: 'scheduling',
  TEAM_MANAGEMENT: 'team_management',
  API_ACCESS: 'api_access',
  PRIORITY_SUPPORT: 'priority_support',
  ANALYTICS: 'analytics',
  REFERRALS: 'referrals',
  AFFILIATES: 'affiliates',
} as const;

/** Error codes shared across clients */
export const ERROR_CODES = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  LICENSE_INVALID: 'LICENSE_INVALID',
  LICENSE_EXPIRED: 'LICENSE_EXPIRED',
  LICENSE_SUSPENDED: 'LICENSE_SUSPENDED',
  DEVICE_LIMIT: 'DEVICE_LIMIT',
  SUBSCRIPTION_REQUIRED: 'SUBSCRIPTION_REQUIRED',
  ACCESS_REQUEST_PENDING: 'ACCESS_REQUEST_PENDING',
  EMAIL_NOT_VERIFIED: 'EMAIL_NOT_VERIFIED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
} as const;
