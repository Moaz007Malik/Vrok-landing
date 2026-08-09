'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { APP_NAME } from '@social-publisher/shared';
import {
  detectClientOs,
  downloadLinkProps,
  getEnvPlatformDownloads,
  isExternalDownloadUrl,
  mergeManifest,
  type DesktopManifest,
  type DownloadPlatformId,
  type PlatformDownload,
} from '../../lib/downloads';

type Row = PlatformDownload & { sizeLabel?: string; version?: string };

export default function DownloadsPage() {
  return (
    <Suspense fallback={<main className="lp-container py-16">Loading…</main>}>
      <DownloadsContent />
    </Suspense>
  );
}

function DownloadsContent() {
  const fromSignup = useSearchParams().get('from') === 'signup';
  const envRows = useMemo(() => getEnvPlatformDownloads(), []);
  const [rows, setRows] = useState<Row[]>(envRows);
  const [version, setVersion] = useState<string | null>(null);
  const [preferred, setPreferred] = useState<DownloadPlatformId>('windows');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPreferred(detectClientOs());
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch('/downloads/desktop/manifest.json', { cache: 'no-store' });
        if (!res.ok) throw new Error('no manifest');
        const manifest = (await res.json()) as DesktopManifest;
        if (cancelled) return;
        setVersion(manifest.version);
        setRows(mergeManifest(envRows, manifest));
      } catch {
        if (!cancelled) setRows(envRows);
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [envRows]);

  const available = rows.filter((r) => r.url);
  const preferredRow = rows.find((r) => r.id === preferred && r.url) ?? available[0] ?? null;
  const anyReady = available.length > 0;
  const hostedExternally = preferredRow?.url ? isExternalDownloadUrl(preferredRow.url) : false;

  return (
    <main className="lp-container py-14 sm:py-16">
      {fromSignup ? (
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
          Step 3 of 3 · Install
        </p>
      ) : null}

      <h1 className="page-title text-4xl tracking-tight">Download {APP_NAME}</h1>
      <p className="mt-3 max-w-xl text-[color:var(--color-ink-muted)]">
        {fromSignup
          ? 'Install the desktop app, then sign in with the account you just created. Videos stay on your machine.'
          : 'Publish local videos from your computer. Sign in with your Vrok account after install.'}
      </p>
      {version ? (
        <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
          Latest build · v{version}
        </p>
      ) : null}
      {hostedExternally ? (
        <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
          Windows installer is hosted externally (e.g. MediaFire). Download opens in a new tab.
        </p>
      ) : null}

      {preferredRow?.url ? (
        <div className="mt-8 max-w-xl rounded-xl border border-[color:var(--color-signal)]/30 bg-[color:var(--color-signal)]/8 p-6">
          <p className="text-sm font-medium text-[color:var(--color-signal)]">Recommended for this device</p>
          <p className="mt-1 text-xl font-semibold">{preferredRow.name}</p>
          <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
            {preferredRow.hint}
            {preferredRow.sizeLabel ? ` · ${preferredRow.sizeLabel}` : ''}
          </p>
          <a {...downloadLinkProps(preferredRow.url)} className="btn-primary-site mt-5 inline-flex">
            Download for {preferredRow.name}
          </a>
        </div>
      ) : null}

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {rows.map((row) => (
          <PlatformCard key={row.id} row={row} loading={!ready} featured={row.id === preferred} />
        ))}
      </div>

      {!anyReady && ready ? (
        <div className="mt-10 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-6">
          <h2 className="font-semibold">Windows installer not linked yet</h2>
          <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
            Upload <code className="text-[color:var(--color-signal)]">Vrok-Setup-*.exe</code> to MediaFire
            (or any host), copy the public share link, then set it on the landing site:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-[color:var(--color-canvas)] p-4 text-sm leading-relaxed">
            {`NEXT_PUBLIC_DOWNLOAD_WINDOWS_URL=https://www.mediafire.com/file/.../Vrok-Setup-0.1.0.exe/file`}
          </pre>
          <p className="mt-3 text-sm text-[color:var(--color-ink-muted)]">
            On Vercel: Project → Settings → Environment Variables → Redeploy.
          </p>
        </div>
      ) : null}

      <section className="mt-12 max-w-2xl">
        <h2 className="page-title text-2xl">How to use the desktop app</h2>
        <ol className="mt-4 space-y-3 text-[color:var(--color-ink-muted)]">
          <li>
            <span className="font-medium text-[color:var(--color-ink)]">1. Create a web account</span> —{' '}
            <Link href="/signup" className="text-[color:var(--color-signal)]">
              Sign up
            </Link>{' '}
            on this site (Free works for testing).
          </li>
          <li>
            <span className="font-medium text-[color:var(--color-ink)]">2. Install Vrok</span> — download
            for your OS above, run the installer, open the app.
          </li>
          <li>
            <span className="font-medium text-[color:var(--color-ink)]">3. Sign in</span> — use the same
            email/password as the website. License activates for Free automatically.
          </li>
          <li>
            <span className="font-medium text-[color:var(--color-ink)]">4. Connect platforms</span> — add
            OAuth apps under{' '}
            <Link href="/account/integrations" className="text-[color:var(--color-signal)]">
              Account → Integrations
            </Link>
            , then Connect from the desktop app.
          </li>
          <li>
            <span className="font-medium text-[color:var(--color-ink)]">5. Publish</span> — watch a folder
            or import files. Queue stays local; only accounts/licenses sync to the cloud.
          </li>
        </ol>
      </section>

      <section className="mt-12 max-w-2xl">
        <h2 className="page-title text-2xl">How to share the app with others</h2>
        <ul className="mt-4 space-y-2 text-[color:var(--color-ink-muted)]">
          <li>
            Share this site’s{' '}
            <Link href="/downloads" className="text-[color:var(--color-signal)]">
              /downloads
            </Link>{' '}
            page (they use the MediaFire button).
          </li>
          <li>Or share the MediaFire link directly.</li>
          <li>Each user still signs up / signs in with their own Vrok account.</li>
        </ul>
      </section>

      <div className="mt-10 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-6">
        <h2 className="font-semibold">Developers · run without packaging</h2>
        <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
          From the monorepo (backend should be on :4000):
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg bg-[color:var(--color-canvas)] p-4 text-sm">
          npm run dev:backend{'\n'}npm run dev:desktop
        </pre>
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <Link href="/login" className="text-[color:var(--color-signal)]">
          Sign in
        </Link>
        <Link href="/account" className="text-[color:var(--color-ink-muted)]">
          Account
        </Link>
        <Link href="/docs" className="text-[color:var(--color-ink-muted)]">
          Docs
        </Link>
      </div>
    </main>
  );
}

function PlatformCard({
  row,
  loading,
  featured,
}: {
  row: Row;
  loading: boolean;
  featured: boolean;
}) {
  const available = Boolean(row.url);

  return (
    <div
      className={`rounded-xl border p-5 ${
        featured && available
          ? 'border-[color:var(--color-signal)]/35 bg-[color:var(--color-signal)]/5'
          : 'border-[color:var(--color-line)] bg-[color:var(--color-panel)]'
      }`}
    >
      <p className="font-semibold">{row.name}</p>
      <p className="mt-2 text-xs text-[color:var(--color-ink-muted)]">
        {available
          ? `${row.hint}${row.sizeLabel ? ` · ${row.sizeLabel}` : ''}${
              row.url && isExternalDownloadUrl(row.url) ? ' · external host' : ''
            }`
          : loading
            ? 'Checking…'
            : 'Not published yet'}
      </p>
      {available && row.url ? (
        <a {...downloadLinkProps(row.url)} className="btn-primary-site btn-compact mt-4 w-full">
          Download
        </a>
      ) : (
        <button
          type="button"
          disabled
          className="mt-4 w-full rounded-md border border-[color:var(--color-line)] px-3 py-2 text-sm text-[color:var(--color-ink-muted)] opacity-60"
        >
          Coming soon
        </button>
      )}
    </div>
  );
}
