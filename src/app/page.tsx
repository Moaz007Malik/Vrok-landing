'use client';

import Link from 'next/link';
import { APP_NAME } from '@social-publisher/shared';
import { useAuth } from '../components/AuthProvider';
import { ScrollMorphField } from '../components/ScrollMorphField';
import { downloadLinkProps, getWindowsDownloadUrl } from '../lib/downloads';

const platforms =
  'YouTube · Facebook · Instagram · TikTok · X · LinkedIn · Threads · Pinterest';

const pillars = [
  {
    title: 'Files stay on disk',
    body: 'Paths and job state live in a local database. Your library never becomes cloud storage.',
  },
  {
    title: 'Cloud is control only',
    body: 'Accounts, licenses, and OAuth apps live on the site—so the desktop app can publish.',
  },
  {
    title: 'One queue, many platforms',
    body: 'Watch a folder or import files. Pause, retry, and schedule without re-uploading to a vault.',
  },
];

const steps = [
  { n: '1', title: 'Create an account', body: 'Free to start. Pick a plan when you need more.' },
  { n: '2', title: 'Install desktop', body: 'Sign in once. Free licenses activate automatically.' },
  { n: '3', title: 'Connect platforms', body: 'Add your OAuth apps, then connect channels from the app.' },
  { n: '4', title: 'Publish from disk', body: 'Queue uploads from local files. Binaries stay put.' },
];

const queueRows = [
  { file: 'launch-cut-v3.mp4', dest: 'YouTube · Instagram', state: 'Uploading', tone: 'live' as const },
  { file: 'short-b-roll.mov', dest: 'TikTok · Reels', state: 'Queued', tone: 'idle' as const },
  { file: 'trailer-16x9.mp4', dest: 'X · LinkedIn', state: 'Scheduled', tone: 'wait' as const },
];

export default function HomePage() {
  const { signedIn } = useAuth();
  const windowsUrl = getWindowsDownloadUrl();
  const primaryHref = signedIn ? '/account' : '/signup';
  const primaryLabel = signedIn ? 'Open account' : 'Start free';
  const fallbackHref = signedIn ? '/downloads' : '/pricing';
  const secondaryLabel = windowsUrl
    ? 'Download for Windows'
    : signedIn
      ? 'Get the app'
      : 'See pricing';

  return (
    <main className="lp">
      <ScrollMorphField />

      <section className="lp-hero" aria-label="Intro">
        <div className="lp-container lp-hero-grid">
          <div className="lp-hero-copy">
            <p className="lp-brand" aria-label={APP_NAME}>
              {APP_NAME}
            </p>
            <h1 className="lp-headline">Publish from your disk. Keep the files local.</h1>
            <p className="lp-sub">
              Desktop multi-platform uploads. Cloud handles identity and licenses—not your video
              library.
            </p>
            <div className="lp-actions">
              <Link href={primaryHref} className="btn-primary-site">
                {primaryLabel}
              </Link>
              {windowsUrl ? (
                <a {...downloadLinkProps(windowsUrl)} className="btn-secondary-site">
                  {secondaryLabel}
                </a>
              ) : (
                <Link href={fallbackHref} className="btn-secondary-site">
                  {secondaryLabel}
                </Link>
              )}
            </div>
            <p className="lp-platforms-line">{platforms}</p>
          </div>

          <div className="lp-hero-stage" aria-hidden>
            <div className="lp-product">
              <div className="lp-product-bar">
                <span className="lp-product-dots" />
                <span className="lp-product-title">Local queue</span>
                <span className="lp-product-pill">On disk</span>
              </div>
              <ul className="lp-product-list">
                {queueRows.map((row) => (
                  <li key={row.file} className="lp-product-row">
                    <div className="lp-product-file">
                      <span className="lp-product-name">{row.file}</span>
                      <span className="lp-product-dest">{row.dest}</span>
                    </div>
                    <span className={`lp-product-state is-${row.tone}`}>{row.state}</span>
                  </li>
                ))}
              </ul>
              <div className="lp-product-foot">
                <span>3 jobs · 2.4 GB local</span>
                <span className="lp-product-foot-accent">No cloud library</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-section" id="product">
        <div className="lp-container">
          <div className="lp-section-head">
            <h2 className="lp-display">Local media. Cloud control.</h2>
            <p className="lp-lede">
              Most tools upload your library first. Vrok keeps paths on your machine and only uses
              the cloud for accounts, plans, and OAuth.
            </p>
          </div>
          <div className="lp-pillars">
            {pillars.map((p) => (
              <article key={p.title} className="lp-pillar">
                <h3 className="lp-pillar-title">{p.title}</h3>
                <p className="lp-pillar-body">{p.body}</p>
              </article>
            ))}
          </div>
          <Link href="/features" className="lp-text-link">
            Full feature list
          </Link>
        </div>
      </section>

      <section className="lp-section lp-section-band" id="how">
        <div className="lp-container">
          <div className="lp-section-head">
            <h2 className="lp-display">How it works</h2>
            <p className="lp-lede">Four steps from empty machine to live publish queue.</p>
          </div>
          <ol className="lp-flow">
            {steps.map((s) => (
              <li key={s.n} className="lp-flow-item">
                <span className="lp-flow-n">{s.n}</span>
                <h3 className="lp-flow-title">{s.title}</h3>
                <p className="lp-flow-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-section lp-section-end">
        <div className="lp-container lp-end">
          <h2 className="lp-display lp-display-wide">Start free. Connect platforms when you need them.</h2>
          <p className="lp-lede">
            No Stripe cart. Paid plans are granted after offline payment confirmation.
          </p>
          <div className="lp-actions">
            <Link href={primaryHref} className="btn-primary-site">
              {primaryLabel}
            </Link>
            {windowsUrl ? (
              <a {...downloadLinkProps(windowsUrl)} className="btn-secondary-site">
                Download for Windows
              </a>
            ) : (
              <Link href="/contact" className="btn-secondary-site">
                Contact sales
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
