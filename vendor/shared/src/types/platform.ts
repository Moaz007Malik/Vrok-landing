import type {
  AnnouncementSeverity,
  AuditAction,
  BaseEntity,
  FeatureFlagScope,
  NotificationType,
  TicketPriority,
  TicketStatus,
} from './common.js';

export interface Notification extends BaseEntity {
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  readAt?: string;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface Announcement extends BaseEntity {
  title: string;
  body: string;
  severity: AnnouncementSeverity;
  isActive: boolean;
  startsAt: string;
  endsAt?: string;
  targetPlans: string[];
  targetRoles: string[];
  dismissible: boolean;
}

export interface SupportTicket extends BaseEntity {
  userId: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  assignedTo?: string;
  messages: TicketMessage[];
  resolvedAt?: string;
}

export interface TicketMessage {
  id: string;
  authorId: string;
  authorRole: string;
  body: string;
  attachments?: string[];
  createdAt: string;
}

export interface AuditLog extends BaseEntity {
  actorId?: string;
  actorEmail?: string;
  actorRole?: string;
  action: AuditAction;
  resource: string;
  resourceId?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  success: boolean;
  errorMessage?: string;
}

export interface FeatureFlag extends BaseEntity {
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  scope: FeatureFlagScope;
  targetIds: string[];
  rolloutPercentage: number;
}

export interface AnalyticsEvent extends BaseEntity {
  userId?: string;
  deviceId?: string;
  event: string;
  category: string;
  properties?: Record<string, unknown>;
  sessionId?: string;
  platform?: string;
  appVersion?: string;
}

export interface Referral extends BaseEntity {
  referrerId: string;
  referredUserId: string;
  code: string;
  status: 'pending' | 'completed' | 'rewarded' | 'expired';
  rewardAmount?: number;
  rewardedAt?: string;
}

export interface Affiliate extends BaseEntity {
  userId: string;
  code: string;
  commissionPercent: number;
  totalEarnings: number;
  pendingEarnings: number;
  isActive: boolean;
  payoutEmail?: string;
}
