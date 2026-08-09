'use client';

import type { ReactNode } from 'react';
import { AuthProvider } from './AuthProvider';
import { SiteFooter, SiteHeader } from './SiteChrome';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <div className="site-shell">
        <div className="site-content">
          <SiteHeader />
          <div className="site-main">{children}</div>
          <SiteFooter />
        </div>
      </div>
    </AuthProvider>
  );
}
