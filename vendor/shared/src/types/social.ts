import type { BaseEntity, SocialPlatform, UploadStatus } from './common.js';

export interface ConnectedAccount extends BaseEntity {
  userId: string;
  platform: SocialPlatform;
  platformUserId: string;
  platformUsername: string;
  displayName: string;
  avatarUrl?: string;
  accessTokenEncrypted: string;
  refreshTokenEncrypted?: string;
  tokenExpiresAt?: string;
  scopes: string[];
  isActive: boolean;
  lastUsedAt?: string;
  metadata?: Record<string, unknown>;
}

/** Cloud-side upload log — never stores video binary */
export interface UploadLog extends BaseEntity {
  userId: string;
  deviceId: string;
  platform: SocialPlatform;
  connectedAccountId: string;
  localVideoId: string;
  fileName: string;
  fileSizeBytes: number;
  durationSeconds?: number;
  title: string;
  description?: string;
  status: UploadStatus;
  platformVideoId?: string;
  platformVideoUrl?: string;
  progress: number;
  errorMessage?: string;
  retryCount: number;
  scheduledAt?: string;
  startedAt?: string;
  completedAt?: string;
  thumbnailPath?: string;
  tags?: string[];
  privacy?: 'public' | 'unlisted' | 'private';
}

/** Desktop-local video metadata — path only, never binary */
export interface LocalVideo {
  id: string;
  filePath: string;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSeconds?: number;
  width?: number;
  height?: number;
  thumbnailPath?: string;
  title: string;
  description?: string;
  tags: string[];
  folderPath?: string;
  watchedFolderId?: string;
  analyzedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UploadQueueItem {
  id: string;
  localVideoId: string;
  platform: SocialPlatform;
  connectedAccountId: string;
  status: UploadStatus;
  progress: number;
  priority: number;
  scheduledAt?: string;
  retryCount: number;
  maxRetries: number;
  errorMessage?: string;
  pauseReason?: string;
  createdAt: string;
  updatedAt: string;
}

/** Contract every social platform module must implement */
export interface SocialPlatformModule {
  readonly platform: SocialPlatform;
  authenticate(redirectUri: string): Promise<{ authUrl: string; state: string }>;
  handleCallback(code: string, state: string): Promise<ConnectedAccount>;
  refreshToken(accountId: string): Promise<{ accessToken: string; expiresAt: string }>;
  uploadVideo(params: PlatformUploadParams): Promise<PlatformUploadResult>;
  uploadThumbnail(params: PlatformThumbnailParams): Promise<void>;
  deleteVideo(platformVideoId: string, accountId: string): Promise<void>;
  getUploadStatus(platformVideoId: string, accountId: string): Promise<UploadStatus>;
  disconnect(accountId: string): Promise<void>;
}

export interface PlatformUploadParams {
  accountId: string;
  filePath: string;
  title: string;
  description?: string;
  tags?: string[];
  privacy?: 'public' | 'unlisted' | 'private';
  scheduledAt?: string;
  onProgress?: (percent: number) => void;
}

export interface PlatformUploadResult {
  platformVideoId: string;
  platformVideoUrl?: string;
  status: UploadStatus;
}

export interface PlatformThumbnailParams {
  accountId: string;
  platformVideoId: string;
  thumbnailPath: string;
}
