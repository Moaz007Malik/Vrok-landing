import type { ReactNode } from 'react';
import { AccountNav } from '../../components/AccountNav';

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8">
        <AccountNav />
      </div>
      {children}
    </div>
  );
}
