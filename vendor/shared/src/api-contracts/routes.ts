import { API_PREFIX } from '../constants/index.js';

/**
 * Canonical REST API route map.
 * All apps (desktop, landing, admin, backend) import from here
 * so path strings never drift.
 */
export const AuthRoutes = {
  register: `${API_PREFIX}/auth/register`,
  login: `${API_PREFIX}/auth/login`,
  logout: `${API_PREFIX}/auth/logout`,
  refresh: `${API_PREFIX}/auth/refresh`,
  me: `${API_PREFIX}/auth/me`,
  verifyEmail: `${API_PREFIX}/auth/verify-email`,
  resendVerification: `${API_PREFIX}/auth/resend-verification`,
  forgotPassword: `${API_PREFIX}/auth/forgot-password`,
  resetPassword: `${API_PREFIX}/auth/reset-password`,
} as const;

export const UserRoutes = {
  profile: `${API_PREFIX}/users/profile`,
  preferences: `${API_PREFIX}/users/preferences`,
  devices: `${API_PREFIX}/users/devices`,
  deviceById: (id: string) => `${API_PREFIX}/users/devices/${id}`,
  oauthApps: `${API_PREFIX}/users/oauth-apps`,
  oauthAppByPlatform: (platform: string) => `${API_PREFIX}/users/oauth-apps/${platform}`,
} as const;

export const SubscriptionRoutes = {
  current: `${API_PREFIX}/subscriptions/current`,
  /** Submit a request — admin contacts user and grants access after payment. */
  requestAccess: `${API_PREFIX}/subscriptions/request-access`,
  /** List the current user's access requests. */
  myRequests: `${API_PREFIX}/subscriptions/requests`,
  cancel: `${API_PREFIX}/subscriptions/cancel`,
} as const;

export const PlanRoutes = {
  list: `${API_PREFIX}/plans`,
  byId: (id: string) => `${API_PREFIX}/plans/${id}`,
  bySlug: (slug: string) => `${API_PREFIX}/plans/slug/${slug}`,
} as const;

export const LicenseRoutes = {
  current: `${API_PREFIX}/licenses/current`,
  validate: `${API_PREFIX}/licenses/validate`,
  activate: `${API_PREFIX}/licenses/activate`,
  deactivate: `${API_PREFIX}/licenses/deactivate`,
} as const;

export const CouponRoutes = {
  validate: `${API_PREFIX}/coupons/validate`,
  apply: `${API_PREFIX}/coupons/apply`,
} as const;

export const PaymentRoutes = {
  list: `${API_PREFIX}/payments`,
  invoices: `${API_PREFIX}/payments/invoices`,
  invoiceById: (id: string) => `${API_PREFIX}/payments/invoices/${id}`,
} as const;

export const SocialRoutes = {
  accounts: `${API_PREFIX}/social/accounts`,
  accountById: (id: string) => `${API_PREFIX}/social/accounts/${id}`,
  accountCredentials: (id: string) => `${API_PREFIX}/social/accounts/${id}/credentials`,
  oauthConfigured: `${API_PREFIX}/social/oauth/configured`,
  oauthStart: (platform: string) => `${API_PREFIX}/social/oauth/${platform}`,
  oauthCallback: (platform: string) => `${API_PREFIX}/social/oauth/${platform}/callback`,
  oauthStatus: (platform: string) => `${API_PREFIX}/social/oauth/${platform}/status`,
  disconnect: (id: string) => `${API_PREFIX}/social/accounts/${id}/disconnect`,
  uploadLogs: `${API_PREFIX}/social/uploads`,
  uploadLogById: (id: string) => `${API_PREFIX}/social/uploads/${id}`,
} as const;

export const SyncRoutes = {
  pull: `${API_PREFIX}/sync/pull`,
  push: `${API_PREFIX}/sync/push`,
  status: `${API_PREFIX}/sync/status`,
} as const;

export const NotificationRoutes = {
  list: `${API_PREFIX}/notifications`,
  markRead: (id: string) => `${API_PREFIX}/notifications/${id}/read`,
  markAllRead: `${API_PREFIX}/notifications/read-all`,
} as const;

export const AnnouncementRoutes = {
  active: `${API_PREFIX}/announcements/active`,
} as const;

export const TicketRoutes = {
  list: `${API_PREFIX}/tickets`,
  create: `${API_PREFIX}/tickets`,
  byId: (id: string) => `${API_PREFIX}/tickets/${id}`,
  reply: (id: string) => `${API_PREFIX}/tickets/${id}/messages`,
} as const;

export const AnalyticsRoutes = {
  track: `${API_PREFIX}/analytics/track`,
  summary: `${API_PREFIX}/analytics/summary`,
} as const;

export const ReferralRoutes = {
  me: `${API_PREFIX}/referrals/me`,
  stats: `${API_PREFIX}/referrals/stats`,
} as const;

/** Admin-only routes */
export const AdminRoutes = {
  stats: `${API_PREFIX}/admin/stats`,
  users: `${API_PREFIX}/admin/users`,
  userById: (id: string) => `${API_PREFIX}/admin/users/${id}`,
  suspendUser: (id: string) => `${API_PREFIX}/admin/users/${id}/suspend`,
  unsuspendUser: (id: string) => `${API_PREFIX}/admin/users/${id}/unsuspend`,
  plans: `${API_PREFIX}/admin/plans`,
  planById: (id: string) => `${API_PREFIX}/admin/plans/${id}`,
  coupons: `${API_PREFIX}/admin/coupons`,
  couponById: (id: string) => `${API_PREFIX}/admin/coupons/${id}`,
  payments: `${API_PREFIX}/admin/payments`,
  recordPayment: `${API_PREFIX}/admin/payments`,
  licenses: `${API_PREFIX}/admin/licenses`,
  licenseById: (id: string) => `${API_PREFIX}/admin/licenses/${id}`,
  revokeLicense: (id: string) => `${API_PREFIX}/admin/licenses/${id}/revoke`,
  accessRequests: `${API_PREFIX}/admin/access-requests`,
  accessRequestById: (id: string) => `${API_PREFIX}/admin/access-requests/${id}`,
  subscriptions: `${API_PREFIX}/admin/subscriptions`,
  grantSubscription: `${API_PREFIX}/admin/subscriptions/grant`,
  extendSubscription: (userId: string) => `${API_PREFIX}/admin/subscriptions/${userId}/extend`,
  revokeSubscription: (userId: string) => `${API_PREFIX}/admin/subscriptions/${userId}/revoke`,
  announcements: `${API_PREFIX}/admin/announcements`,
  tickets: `${API_PREFIX}/admin/tickets`,
  ticketById: (id: string) => `${API_PREFIX}/admin/tickets/${id}`,
  analytics: `${API_PREFIX}/admin/analytics`,
  revenue: `${API_PREFIX}/admin/analytics/revenue`,
  growth: `${API_PREFIX}/admin/analytics/growth`,
  auditLogs: `${API_PREFIX}/admin/audit-logs`,
  featureFlags: `${API_PREFIX}/admin/feature-flags`,
  health: `${API_PREFIX}/admin/health`,
} as const;

export const ApiRoutes = {
  auth: AuthRoutes,
  users: UserRoutes,
  subscriptions: SubscriptionRoutes,
  plans: PlanRoutes,
  licenses: LicenseRoutes,
  coupons: CouponRoutes,
  payments: PaymentRoutes,
  social: SocialRoutes,
  sync: SyncRoutes,
  notifications: NotificationRoutes,
  announcements: AnnouncementRoutes,
  tickets: TicketRoutes,
  analytics: AnalyticsRoutes,
  referrals: ReferralRoutes,
  admin: AdminRoutes,
} as const;
