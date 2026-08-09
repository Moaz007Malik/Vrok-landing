import type { Metadata } from 'next';
import { Outfit, Syne } from 'next/font/google';
import './globals.css';
import { AppShell } from '../components/AppShell';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700'],
});

const syne = Syne({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-syne',
  weight: ['600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Vrok — Publish local. Keep files local.',
    template: '%s · Vrok',
  },
  description:
    'Desktop multi-platform publishing. Videos stay on your machine. Cloud handles accounts, licenses, and OAuth credentials.',
  applicationName: 'Vrok',
  openGraph: {
    title: 'Vrok — Publish local. Keep files local.',
    description:
      'Desktop multi-platform publishing. Videos stay on your machine. Cloud handles accounts, licenses, and OAuth credentials.',
    type: 'website',
    siteName: 'Vrok',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vrok — Publish local. Keep files local.',
    description: 'Desktop multi-platform publishing. Local media. Cloud control.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable}`}>
      <body className={`${outfit.className} min-h-screen antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
