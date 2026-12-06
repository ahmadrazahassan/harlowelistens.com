import { Inter_Tight, Outfit } from 'next/font/google';

/**
 * Two typefaces. Nothing else loads.
 *
 * Google Sans is a licensed typeface and is not served from the Google Fonts
 * CDN, so it cannot be fetched here. When the operator supplies the woff2
 * files (see OPEN_ITEMS.md item 2), replace the `display` export below with:
 *
 *   import localFont from 'next/font/local';
 *   export const display = localFont({
 *     variable: '--font-google-sans',
 *     display: 'swap',
 *     src: [
 *       { path: '../assets/fonts/GoogleSans-Regular.woff2', weight: '400', style: 'normal' },
 *       { path: '../assets/fonts/GoogleSans-Medium.woff2',  weight: '500', style: 'normal' },
 *       { path: '../assets/fonts/GoogleSans-Bold.woff2',    weight: '700', style: 'normal' },
 *     ],
 *   });
 *
 * Until then the documented fallback is Outfit, a geometric sans with the same
 * proportions and a compatible x height. Never load Google Sans from an
 * unofficial CDN mirror.
 */
if (process.env.NODE_ENV !== 'production') {
  console.warn(
    '[harlowe] Google Sans woff2 files not supplied. Falling back to Outfit for the display face. See OPEN_ITEMS.md item 2.',
  );
}

export const display = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-google-sans',
  display: 'swap',
});

export const sans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});
