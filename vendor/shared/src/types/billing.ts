import type {
  AccessRequestStatus,
  BaseEntity,
  CouponType,
  LicenseStatus,
  PaymentMethod,
  PaymentStatus,
  PlanInterval,
  SubscriptionStatus,
} from './common.js';

export interface PlanFeatures {
  maxDevices: number;
  maxUploadsPerMonth: number;
  maxVideoSizeMb: number;
  maxScheduledJobs: number;
  platforms: string[];
  folderWatching: boolean;
  prioritySupport: boolean;
  analytics: boolean;
  teamMembers: number;
  offlineGraceDays: number;
  customBranding: boolean;
  apiAccess: boolean;
}

export interface Plan extends BaseEntity {
  name: string;
  slug: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  interval: PlanInterval;
  features: PlanFeatures;
  isActive: boolean;
  isPopular: boolean;
  sortOrder: number;
  trialDays: number;
}

/**
 * Manual subscription — granted by an admin after offline payment
 * (bank transfer, PayPal, cash, etc.). No payment processor.
 */
export interface Subscription extends BaseEntity {
  userId: string;
  planId: string;
  status: SubscriptionStatus;
  interval: PlanInterval;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string;
  trialStart?: string;
  trialEnd?: string;
  /** Admin who last granted / extended access */
  grantedBy?: string;
  grantedAt?: string;
  accessRequestId?: string;
  couponId?: string;
  notes?: string;
}

export interface License extends BaseEntity {
  userId: string;
  subscriptionId: string;
  licenseKey: string;
  status: LicenseStatus;
  maxDevices: number;
  activatedDevices: string[];
  expiresAt: string;
  lastValidatedAt?: string;
  graceExpiresAt?: string;
  features: PlanFeatures;
  suspendedAt?: string;
  suspensionReason?: string;
}

export interface Coupon extends BaseEntity {
  code: string;
  type: CouponType;
  value: number;
  currency?: string;
  maxRedemptions?: number;
  redemptionCount: number;
  minAmount?: number;
  applicablePlanIds: string[];
  startsAt?: string;
  expiresAt?: string;
  isActive: boolean;
}

/** User asks to upgrade; admin contacts them, receives payment, then grants access. */
export interface AccessRequest extends BaseEntity {
  userId?: string;
  email: string;
  name: string;
  company?: string;
  planId: string;
  interval: PlanInterval;
  message?: string;
  preferredContact?: string;
  status: AccessRequestStatus;
  adminNotes?: string;
  handledBy?: string;
  handledAt?: string;
}

/** Payment recorded manually by an admin (no processor). */
export interface Payment extends BaseEntity {
  userId: string;
  subscriptionId?: string;
  accessRequestId?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod;
  reference?: string;
  recordedBy: string;
  paidAt?: string;
  invoiceUrl?: string;
  receiptUrl?: string;
  description?: string;
  couponId?: string;
  refundedAmount?: number;
  notes?: string;
  metadata?: Record<string, string>;
}

export interface Invoice extends BaseEntity {
  userId: string;
  paymentId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  pdfUrl?: string;
  periodStart: string;
  periodEnd: string;
  lineItems: InvoiceLineItem[];
  notes?: string;
}

export interface InvoiceLineItem {
  description: string;
  amount: number;
  quantity: number;
}
