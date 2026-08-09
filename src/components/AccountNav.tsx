'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '../lib/utils';

const links = [
  { href: '/account', label: 'Overview', exact: true },
  { href: '/account/integrations', label: 'Integrations' },
  { href: '/account/plan', label: 'Plan' },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav className="glass-header flex flex-wrap gap-1 p-1.5">
      {links.map((link) => {
        const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'rounded-[0.75rem] px-3 py-1.5 text-sm font-medium transition-colors',
              active
                ? 'bg-[color:var(--color-signal)] text-[#041416]'
                : 'text-[color:var(--color-ink-muted)] hover:bg-white/8 hover:text-[color:var(--color-ink)]',
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
