import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { display, sans } from './fonts';
import { analyticsDomain, indexable, site } from '@/config/site';
import { Analytics } from '@/components/analytics/Analytics';
import { brand } from '@/config/brand';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${brand.name}${site.titleSeparator}${brand.descriptor}`,
    template: `%s${site.titleSeparator}${brand.name}`,
  },
  description: site.defaultDescription,
  applicationName: brand.name,
  authors: [{ name: brand.legalName, url: site.url }],
  creator: brand.legalName,
  publisher: brand.legalName,
  alternates: { canonical: site.url, types: { 'application/rss+xml': '/rss.xml' } },
  robots: { index: indexable, follow: indexable },
  // Paste the verification codes from Google Search Console and Bing
  // Webmaster Tools into these environment variables after the domain is live.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  icons: {
    icon: [{ url: '/brand/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/brand/apple-icon.png', sizes: '180x180' }],
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: '#f1f1f1', // house-allow: the viewport API needs a literal, not a CSS var
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only rounded-md bg-ink-900 px-4 py-2.5 text-body-s font-medium text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {analyticsDomain ? <Analytics domain={analyticsDomain} /> : null}
      </body>
    </html>
  );
}
