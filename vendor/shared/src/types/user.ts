import type { BaseEntity, Role } from './common.js';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  desktopNotifications: boolean;
  autoSync: boolean;
  syncIntervalMinutes: number;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  company?: string;
  website?: string;
  country?: string;
}

export interface User extends BaseEntity {
  email: string;
  emailVerified: boolean;
  role: Role;
  profile: UserProfile;
  preferences: UserPreferences;
  referralCode: string;
  referredBy?: string;
  isActive: boolean;
  isSuspended: boolean;
  suspensionReason?: string;
  lastLoginAt?: string;
  lastLoginIp?: string;
  deviceCount: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
  sessionId: string;
  iat: number;
  exp: number;
}

export interface DeviceInfo {
  deviceId: string;
  deviceName: string;
  platform: 'windows' | 'macos' | 'linux' | 'web';
  appVersion: string;
  osVersion?: string;
  lastSeenAt: string;
}
