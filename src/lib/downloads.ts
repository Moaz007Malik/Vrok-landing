/**
 * Desktop download URLs for the landing site.
 * Set NEXT_PUBLIC_DOWNLOAD_WINDOWS_URL to the public MediaFire (or CDN) installer link.
 */
export type DownloadPlatformId = 'windows' | 'macos' | 'linux';

export type PlatformDownload = {
  id: DownloadPlatformId;
  name: string;
  hint: string;
  /** Absolute or root-relative URL when available */
  url: string | null;
  envKey: string;
};

const DEFAULTS: Omit<PlatformDownload, 'url'>[] = [
  {
    id: 'windows',
    name: 'Windows',
    hint: 'Installer · .exe (64-bit)',
    envKey: 'NEXT_PUBLIC_DOWNLOAD_WINDOWS_URL',
  },
  {
    id: 'macos',
    name: 'macOS',
    hint: 'Disk image · .dmg',
    envKey: 'NEXT_PUBLIC_DOWNLOAD_MAC_URL',
  },
  {
    id: 'linux',
    name: 'Linux',
    hint: 'AppImage',
    envKey: 'NEXT_PUBLIC_DOWNLOAD_LINUX_URL',
  },
];

/** Optional public label for the build (not required). */
export function getPublicAppVersion(): string | null {
  return process.env.NEXT_PUBLIC_APP_VERSION?.trim() || null;
}

/** Server + client: env keys must be written statically for Next.js inlining. */
export function getEnvPlatformDownloads(): PlatformDownload[] {
  const windows =
    process.env.NEXT_PUBLIC_DOWNLOAD_WINDOWS_URL?.trim() ||
    process.env.NEXT_PUBLIC_APP_DOWNLOAD_URL?.trim() ||
    null;
  const macos = process.env.NEXT_PUBLIC_DOWNLOAD_MAC_URL?.trim() || null;
  const linux = process.env.NEXT_PUBLIC_DOWNLOAD_LINUX_URL?.trim() || null;
  const byId: Record<DownloadPlatformId, string | null> = { windows, macos, linux };

  return DEFAULTS.map((p) => ({ ...p, url: byId[p.id] }));
}

export function getWindowsDownloadUrl(): string | null {
  return getEnvPlatformDownloads().find((p) => p.id === 'windows')?.url ?? null;
}

/** First published installer (usually Windows). */
export function getPrimaryDownload(): PlatformDownload | null {
  return getEnvPlatformDownloads().find((p) => p.url) ?? null;
}

/** MediaFire / CDN links open in a new tab; no `download` attr (cross-origin ignored). */
export function isExternalDownloadUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function downloadLinkProps(url: string): {
  href: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
} {
  if (isExternalDownloadUrl(url)) {
    return {
      href: url,
      target: '_blank',
      rel: 'noopener noreferrer',
    };
  }
  return { href: url, download: true };
}

export type DesktopManifest = {
  version: string;
  productName?: string;
  generatedAt?: string;
  platforms: Partial<
    Record<
      DownloadPlatformId,
      { filename: string; url: string; size?: number; sizeLabel?: string }
    >
  >;
};

export function mergeManifest(
  envRows: PlatformDownload[],
  manifest: DesktopManifest | null,
): (PlatformDownload & { sizeLabel?: string; version?: string })[] {
  return envRows.map((row) => {
    // Env/CDN URLs win over local manifest paths
    if (row.url) return { ...row, version: manifest?.version };
    const hit = manifest?.platforms?.[row.id];
    if (hit?.url) {
      return {
        ...row,
        url: hit.url,
        sizeLabel: hit.sizeLabel,
        version: manifest?.version,
      };
    }
    return row;
  });
}

export function detectClientOs(): DownloadPlatformId {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = navigator.userAgent || '';
  if (/Mac|iPhone|iPad|iPod/i.test(ua)) return 'macos';
  if (/Linux|X11|Ubuntu/i.test(ua) && !/Android/i.test(ua)) return 'linux';
  return 'windows';
}
