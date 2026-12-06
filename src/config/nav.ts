export type NavItem = { label: string; href: string };

/** Exactly five items. No dropdowns, no megamenu. PROMPT.md section 10. */
export const primaryNav: NavItem[] = [
  { label: 'Reviews', href: '/reviews' },
  { label: 'Compare', href: '/compare' },
  { label: 'Alternatives', href: '/alternatives' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Reviews',
    items: [
      { label: 'All reviews', href: '/reviews' },
      { label: 'Audiobooks.com', href: '/reviews/audiobooks-com' },
      { label: 'Audible', href: '/reviews/audible' },
      { label: 'Libro.fm', href: '/reviews/libro-fm' },
      { label: 'Everand', href: '/reviews/everand' },
    ],
  },
  {
    title: 'Compare',
    items: [
      { label: 'All comparisons', href: '/compare' },
      { label: 'Audible against Audiobooks.com', href: '/compare/audible-vs-audiobooks-com' },
      { label: 'Audible against Libro.fm', href: '/compare/audible-vs-libro-fm' },
      { label: 'Audible alternatives', href: '/alternatives/audible' },
      { label: 'Free and library apps', href: '/alternatives/free-and-library-apps' },
    ],
  },
  {
    title: 'Publication',
    items: [
      { label: 'About', href: '/about' },
      { label: 'How we review', href: '/how-we-review' },
      { label: 'Editorial policy', href: '/editorial-policy' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'Affiliate disclosure', href: '/affiliate-disclosure' },
      { label: 'Privacy notice', href: '/privacy' },
      { label: 'Terms of use', href: '/terms' },
      { label: 'RSS feed', href: '/rss.xml' },
    ],
  },
];
