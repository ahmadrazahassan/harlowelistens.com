'use client';

import Script from 'next/script';
import { useEffect } from 'react';

type Plausible = (event: string, options?: { props?: Record<string, string> }) => void;

/**
 * Plausible, cookieless. Loaded only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set.
 *
 * Affiliate links go through /go/[slug] on our own domain, so Plausible's
 * outbound tracking cannot see them. A single listener records an "Affiliate
 * click" event with the merchant and the placement instead, which is what
 * tells you which buttons on which pages earn. Nothing about the visitor is
 * attached.
 */
export function Analytics({ domain }: { domain: string }) {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest('a[data-affiliate]');
      if (!link) return;
      const plausible = (window as unknown as { plausible?: Plausible }).plausible;
      plausible?.('Affiliate click', {
        props: {
          merchant: link.getAttribute('data-affiliate') ?? '',
          placement: link.getAttribute('data-placement') ?? '',
        },
      });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.outbound-links.js"
      strategy="afterInteractive"
    />
  );
}
