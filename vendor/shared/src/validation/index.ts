import { z } from 'zod';

export const emailSchema = z.email().max(255).toLowerCase().trim();

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128)
  .regex(/[A-Z]/, 'Must contain an uppercase letter')
  .regex(/[a-z]/, 'Must contain a lowercase letter')
  .regex(/[0-9]/, 'Must contain a number');

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: z.string().min(1).max(100).trim(),
  lastName: z.string().min(1).max(100).trim(),
  referralCode: z.string().max(32).optional(),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1),
  deviceId: z.string().optional(),
  deviceName: z.string().max(200).optional(),
  platform: z.enum(['windows', 'macos', 'linux', 'web']).optional(),
  appVersion: z.string().optional(),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});

export const passwordResetRequestSchema = z.object({
  email: emailSchema,
});

export const passwordResetSchema = z.object({
  token: z.string().min(1),
  password: passwordSchema,
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(1).max(100).optional(),
  lastName: z.string().min(1).max(100).optional(),
  displayName: z.string().min(1).max(100).optional(),
  bio: z.string().max(500).optional(),
  company: z.string().max(200).optional(),
  website: z.union([z.url(), z.literal('')]).optional(),
  country: z.string().max(100).optional(),
  avatarUrl: z.url().optional(),
});

export const updatePreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).optional(),
  language: z.string().max(10).optional(),
  timezone: z.string().max(64).optional(),
  emailNotifications: z.boolean().optional(),
  pushNotifications: z.boolean().optional(),
  desktopNotifications: z.boolean().optional(),
  autoSync: z.boolean().optional(),
  syncIntervalMinutes: z.number().int().min(5).max(1440).optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  search: z.string().max(200).optional(),
});

export const licenseValidateSchema = z.object({
  licenseKey: z.string().min(8).max(128),
  device: z.object({
    deviceId: z.string().min(1).max(128),
    deviceName: z.string().min(1).max(200),
    platform: z.enum(['windows', 'macos', 'linux', 'web']),
    appVersion: z.string().min(1).max(32),
    osVersion: z.string().max(64).optional(),
  }),
});

export const accessRequestSchema = z.object({
  email: emailSchema,
  name: z.string().min(1).max(200).trim(),
  company: z.string().max(200).optional(),
  planId: z.string().min(1),
  interval: z.enum(['month', 'year', 'lifetime']),
  message: z.string().max(2000).optional(),
  preferredContact: z.string().max(200).optional(),
});

export const grantSubscriptionSchema = z.object({
  userId: z.string().min(1),
  planId: z.string().min(1),
  interval: z.enum(['month', 'year', 'lifetime']),
  periodStart: z.iso.datetime().optional(),
  periodEnd: z.iso.datetime().optional(),
  accessRequestId: z.string().optional(),
  notes: z.string().max(2000).optional(),
  trialDays: z.number().int().nonnegative().optional(),
});

export const extendSubscriptionSchema = z.object({
  periodEnd: z.iso.datetime(),
  notes: z.string().max(2000).optional(),
});

export const recordPaymentSchema = z.object({
  userId: z.string().min(1),
  subscriptionId: z.string().optional(),
  accessRequestId: z.string().optional(),
  amount: z.number().positive(),
  currency: z.string().length(3).default('USD'),
  method: z.enum(['bank_transfer', 'paypal', 'cash', 'crypto', 'other', 'manual']),
  reference: z.string().max(200).optional(),
  paidAt: z.iso.datetime().optional(),
  description: z.string().max(500).optional(),
  notes: z.string().max(2000).optional(),
  couponId: z.string().optional(),
});

export const couponCreateSchema = z.object({
  code: z.string().min(3).max(64).toUpperCase(),
  type: z.enum(['percent', 'fixed']),
  value: z.number().positive(),
  currency: z.string().length(3).optional(),
  maxRedemptions: z.number().int().positive().optional(),
  minAmount: z.number().nonnegative().optional(),
  applicablePlanIds: z.array(z.string()).default([]),
  startsAt: z.iso.datetime().optional(),
  expiresAt: z.iso.datetime().optional(),
});

export const syncRequestSchema = z.object({
  deviceId: z.string().min(1),
  lastSyncedAt: z.iso.datetime().optional(),
  uploadLogs: z
    .array(
      z.object({
        id: z.string().optional(),
        platform: z.string(),
        localVideoId: z.string(),
        fileName: z.string(),
        fileSizeBytes: z.number(),
        title: z.string(),
        status: z.string(),
        progress: z.number().min(0).max(100),
        platformVideoId: z.string().optional(),
        errorMessage: z.string().optional(),
      }),
    )
    .optional(),
});

export const createTicketSchema = z.object({
  subject: z.string().min(3).max(200),
  body: z.string().min(10).max(5000),
  category: z.string().min(1).max(64),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).default('medium'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type LicenseValidateInput = z.infer<typeof licenseValidateSchema>;
export type AccessRequestInput = z.infer<typeof accessRequestSchema>;
export type GrantSubscriptionInput = z.infer<typeof grantSubscriptionSchema>;
export type ExtendSubscriptionInput = z.infer<typeof extendSubscriptionSchema>;
export type RecordPaymentInput = z.infer<typeof recordPaymentSchema>;
export type CouponCreateInput = z.infer<typeof couponCreateSchema>;
export type SyncRequestInput = z.infer<typeof syncRequestSchema>;
export type CreateTicketInput = z.infer<typeof createTicketSchema>;
