/** Common entity identifiers and timestamps */
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export type Role = 'user' | 'admin' | 'superadmin' | 'support';

/** Manual subscriptions — status set by admin after offline payment. */
export type SubscriptionStatus =
  | 'pending'
  | 'active'
  | 'trialing'
  | 'expired'
  | 'canceled'
  | 'paused';

export type LicenseStatus = 'active' | 'expired' | 'suspended' | 'revoked' | 'grace';

export type PlanInterval = 'month' | 'year' | 'lifetime';

/** How the customer paid offline before admin granted access. */
export type PaymentMethod =
  | 'bank_transfer'
  | 'paypal'
  | 'cash'
  | 'crypto'
  | 'other'
  | 'manual';

export type PaymentStatus =
  | 'pending'
  | 'succeeded'
  | 'failed'
  | 'refunded'
  | 'partially_refunded'
  | 'canceled';

/** User contacted admin / requested a paid plan. */
export type AccessRequestStatus =
  | 'pending'
  | 'contacted'
  | 'awaiting_payment'
  | 'approved'
  | 'rejected'
  | 'canceled';

export type CouponType = 'percent' | 'fixed';

export type TicketStatus = 'open' | 'in_progress' | 'waiting' | 'resolved' | 'closed';

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export type NotificationType =
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'billing'
  | 'license'
  | 'announcement'
  | 'upload'
  | 'system';

export type SocialPlatform =
  | 'youtube'
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'twitter'
  | 'linkedin'
  | 'threads'
  | 'pinterest';

export type UploadStatus =
  | 'queued'
  | 'preparing'
  | 'uploading'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'canceled'
  | 'paused'
  | 'retrying';

export type AnnouncementSeverity = 'info' | 'warning' | 'critical';

export type FeatureFlagScope = 'global' | 'plan' | 'user' | 'device';

export type AuditAction =
  | 'create'
  | 'update'
  | 'delete'
  | 'login'
  | 'logout'
  | 'login_failed'
  | 'password_reset'
  | 'subscribe'
  | 'unsubscribe'
  | 'access_request'
  | 'grant_access'
  | 'revoke_access'
  | 'extend_access'
  | 'license_validate'
  | 'license_revoke'
  | 'payment'
  | 'refund'
  | 'admin_action'
  | 'oauth_connect'
  | 'oauth_disconnect'
  | 'upload'
  | 'sync'
  | 'feature_flag';
