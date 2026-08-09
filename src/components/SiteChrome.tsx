'use client';

import Link from 'next/link';
import { APP_NAME } from '@social-publisher/shared';
import { useAuth } from './AuthProvider';

const links = [
  { href: '/#product', label: 'Product' },
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/downloads', label: 'Download' },
  { href: '/docs', label: 'Docs' },
];

export function SiteHeader() {
  const { ready, signedIn, user, session } = useAuth();
  const label = user?.profile.firstName || session?.name?.split(' ')[0] || 'Account';

  return (
    <header className="site-header">
      <div className="lp-container site-header-inner">
        <div className="site-header-left">
          <Link href="/" className="brand-mark">
            {APP_NAME}
          </Link>
          <nav className="site-nav" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="site-header-actions">
          {!ready ? (
            <span className="site-header-muted" aria-hidden>
              ···
            </span>
          ) : signedIn ? (
            <Link href="/account" className="btn-primary-site btn-compact">
              {label}
            </Link>
          ) : (
            <>
              <Link href="/login" className="site-header-muted">
                Sign in
              </Link>
              <Link href="/signup" className="btn-primary-site btn-compact">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="lp-container site-footer-inner">
        <div>
          <p className="brand-mark">{APP_NAME}</p>
          <p className="site-footer-tag">Local media. Cloud control.</p>
        </div>
        <nav className="site-footer-links" aria-label="Footer">
          <Link href="/downloads">Downloads</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <p className="site-footer-copy">© 2026 {APP_NAME}</p>
      </div>
    </footer>
  );
}
