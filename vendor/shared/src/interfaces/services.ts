import type { SocialPlatform, UploadStatus } from '../types/index.js';

export interface IAuthService {
  register(email: string, password: string, profile: { firstName: string; lastName: string }): Promise<unknown>;
  login(email: string, password: string, device?: unknown): Promise<unknown>;
  logout(sessionId: string): Promise<void>;
  refreshToken(refreshToken: string): Promise<unknown>;
  verifyEmail(token: string): Promise<void>;
  requestPasswordReset(email: string): Promise<void>;
  resetPassword(token: string, newPassword: string): Promise<void>;
}

export interface IBillingService {
  /** User asks for a paid plan; admin follows up offline. */
  requestAccess(input: {
    userId?: string;
    email: string;
    name: string;
    company?: string;
    planId: string;
    interval: 'month' | 'year' | 'lifetime';
    message?: string;
    preferredContact?: string;
  }): Promise<unknown>;
  /** Admin grants / renews subscription after receiving payment. */
  grantSubscription(adminId: string, input: {
    userId: string;
    planId: string;
    interval: 'month' | 'year' | 'lifetime';
    periodStart?: string;
    periodEnd?: string;
    accessRequestId?: string;
    notes?: string;
    trialDays?: number;
  }): Promise<unknown>;
  extendSubscription(adminId: string, userId: string, periodEnd: string, notes?: string): Promise<unknown>;
  revokeSubscription(adminId: string, userId: string, reason?: string): Promise<void>;
  cancelSubscription(userId: string, atPeriodEnd?: boolean): Promise<void>;
  recordPayment(adminId: string, input: unknown): Promise<unknown>;
  getInvoices(userId: string): Promise<unknown[]>;
}

export interface ILicenseService {
  validate(licenseKey: string, deviceId: string, deviceInfo: unknown): Promise<unknown>;
  activateDevice(licenseId: string, deviceId: string): Promise<void>;
  deactivateDevice(licenseId: string, deviceId: string): Promise<void>;
  revoke(licenseId: string, reason: string): Promise<void>;
}

export interface INotificationService {
  send(userId: string, payload: unknown): Promise<void>;
  sendEmail(to: string, template: string, data: Record<string, unknown>): Promise<void>;
  markRead(notificationId: string, userId: string): Promise<void>;
}

export interface IAnalyticsService {
  track(event: string, properties?: Record<string, unknown>): Promise<void>;
  getDashboard(from: string, to: string): Promise<unknown>;
}

export interface ISocialService {
  getAuthUrl(platform: SocialPlatform, userId: string): Promise<{ authUrl: string; state: string }>;
  handleOAuthCallback(platform: SocialPlatform, code: string, state: string): Promise<unknown>;
  disconnect(accountId: string, userId: string): Promise<void>;
  logUpload(log: unknown): Promise<void>;
  updateUploadStatus(logId: string, status: UploadStatus, progress?: number): Promise<void>;
}

export interface IAdminService {
  listUsers(query: unknown): Promise<unknown>;
  suspendUser(userId: string, reason: string): Promise<void>;
  managePlan(planId: string, updates: unknown): Promise<unknown>;
  listAccessRequests(query: unknown): Promise<unknown>;
  updateAccessRequest(id: string, updates: unknown): Promise<unknown>;
  getSystemHealth(): Promise<SystemHealth>;
}

export interface SystemHealth {
  status: 'healthy' | 'degraded' | 'down';
  services: Array<{
    name: string;
    status: 'up' | 'down' | 'degraded';
    latencyMs?: number;
  }>;
  checkedAt: string;
}

/** Marker interfaces for future microservice extraction */
export type ServiceModule =
  | 'auth'
  | 'billing'
  | 'notification'
  | 'analytics'
  | 'media'
  | 'admin'
  | 'social'
  | 'license'
  | 'sync';
