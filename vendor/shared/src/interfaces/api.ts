import type {
  Announcement,
  AuthTokens,
  ConnectedAccount,
  Coupon,
  DeviceInfo,
  License,
  Notification,
  Plan,
  Subscription,
  UploadLog,
  User,
  UserPreferences,
  UserProfile,
} from '../types/index.js';

/** Paginated list envelope used by all list endpoints */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/** Standard API success/error envelope */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: Record<string, unknown>;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown> | Array<{ field: string; message: string }>;
  statusCode: number;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

/** Desktop ↔ cloud sync payload */
export interface SyncPayload {
  profile: UserProfile;
  preferences: UserPreferences;
  subscription: Subscription | null;
  license: License | null;
  coupons: Coupon[];
  announcements: Announcement[];
  notifications: Notification[];
  connectedAccounts: Omit<ConnectedAccount, 'accessTokenEncrypted' | 'refreshTokenEncrypted'>[];
  plans: Plan[];
  syncedAt: string;
}

export interface SyncRequest {
  deviceId: string;
  lastSyncedAt?: string;
  uploadLogs?: Partial<UploadLog>[];
}

export interface LicenseValidationRequest {
  licenseKey: string;
  device: DeviceInfo;
}

export interface LicenseValidationResponse {
  valid: boolean;
  license: License;
  subscription: Subscription | null;
  offlineGraceDays: number;
  features: License['features'];
  reason?: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

export interface RegisterResponse {
  user: User;
  tokens: AuthTokens;
  requiresEmailVerification: boolean;
}
