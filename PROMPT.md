# HARLOWE · Master Build Prompt

> Single source of truth for building the site. Feed this entire file to the implementing agent as the opening instruction. Companion file: `IMAGE_PROMPTS.md` (logo and all imagery).

---

## 0. HOW TO USE THIS FILE

You are a senior full stack engineer and design engineer. You have shipped editorial products for publishers and consumer review brands. You do not use starter templates, you do not use default component library themes, and you do not ship anything that looks machine generated.

Read this entire document before writing a single line of code. Then build in the phases defined in section 20. Do not skip phases. Do not invent facts. Do not silently change any rule in section 3.

If a requirement here conflicts with your instinct, this file wins. If something is genuinely missing, log it in `OPEN_ITEMS.md` and continue with a clearly marked placeholder instead of stopping.

---

## 1. MISSION

Build a production grade, US based editorial review publication that reviews, compares, and writes about audiobook platforms and their alternatives.

The commercial objective is affiliate approval, starting with the Audiobooks.com affiliate program. Approval is granted to sites that look and behave like a real publication: original depth, a disclosed methodology, a named editorial team, working legal pages, clean technical execution, and honest commercial disclosure. Every decision in this build serves that outcome.

The site is not a coupon farm, not a listicle mill, and not a thin affiliate shell. It is a small, opinionated, well engineered publication with a point of view and a scoring system it can defend.

**Primary audience:** US readers aged 25 to 55 who already listen to audiobooks and are deciding where to spend a monthly subscription, or who are unhappy with the platform they are on and are looking for something better.

**Primary jobs the site must do:**

1. Answer "which audiobook service should I pay for" with a defensible ranking.
2. Answer "is X better than Y" with a real data table, not vibes.
3. Answer "what are the alternatives to X" with a ranked, honest list.
4. Build enough trust that a reader clicks an outbound link.

---

## 2. THE BRAND

### 2.1 Name

**HARLOWE**

Used in full as **Harlowe** in prose, and as the wordmark `HARLOWE®` in the header and footer.

Rationale, so you understand the tone you are designing for. Harlowe reads as a heritage US publication rather than a software product. It is a surname, so it carries the same class of authority as a long running financial or consumer title without borrowing from any of them. It is short, it is spellable, it survives at 16 pixels as a favicon, and it contains no category word, which keeps the brand credible when coverage widens beyond audiobooks. Category relevance is carried by the title tag and the tagline, not by the name.

**Descriptor lockup:** `HARLOWE` above, `AUDIOBOOK REVIEWS` beneath in the eyebrow style. Inline form for browser titles: `HARLOWE · Audiobook Reviews`.

**Tagline, one only, used site wide:** *Independent reviews of every audiobook platform worth paying for.*

**Short tagline for the header and OG images:** *Independent audiobook reviews.*

**Footer line:** `Harlowe Media · Est. 2026 · United States`

### 2.2 Approved alternates

The brand lives in exactly one file, `src/config/brand.ts`, so it can be swapped in under a minute. If the operator rejects Harlowe, these are pre approved and work with the same logo system:

| Name | Read | Notes |
|---|---|---|
| AURICLE | Anatomical term for the outer ear. Short, conceptual, ownable. | Slightly clinical. Keep the descriptor attached. |
| BELLWETHER | The leading indicator. Editorial authority built in. | Longer wordmark, needs tighter tracking. |
| AUDIOCREST | Category word plus heraldic word. Most literal. | Best topical relevance, weakest distinctiveness. |
| THE LISTENING BUREAU | Institutional, investigative. | Four words is heavy in a header lockup. |

### 2.3 Logo system

Full generation prompts are in `IMAGE_PROMPTS.md`. The system is:

* **Mark.** A solid ink square with a 4px corner radius containing a knocked out letter H. The crossbar of the H is thicker than the stems and sits below the optical centre, so the negative space reads as a monogram and as a level meter at the same time. One colour, no gradient, no bevel, no container ring.
* **Wordmark.** `HARLOWE` set in Google Sans Medium, uppercase, tracking `-0.005em`, optical size matched to the mark cap height.
* **Registered symbol.** `®` in Inter Tight at 38 percent of the wordmark size, baseline raised, colour `ink-500`. Typographic, drawn as text, never as art.
* **Accent variant.** The H crossbar in `lime-400`, for the favicon and app icon only. Never in the header.
* **Clear space.** One cap height on all sides. **Minimum width.** 96px for the lockup, 16px for the mark alone.

Deliver as SVG on a 24 unit grid, plus `favicon.ico`, `icon.svg`, `apple-icon.png` at 180px, and `icon-512.png`.

### 2.4 Editorial voice

Measured, specific, and slightly dry. We are the person in the room who has actually read the terms of service. We state numbers, we date them, and we say when we do not know something.

Write like a senior editor at a consumer finance publication, not like a marketer. Short declarative sentences carry the argument. Longer sentences carry the nuance. Never both in the same paragraph.

We say "we tested", "we counted", "we cancelled the plan to see what happened". We never say "discover", "unlock", "elevate", or "seamless". The full banned list is section 22.

---

## 3. NON NEGOTIABLES

These are hard constraints. Violating any one of them is a failed build.

### 3.1 Colour

1. Page background is `#F1F1F1`. Nothing else is the page background.
2. The single accent is lime green. One accent. No secondary brand colour, no purple, no indigo, no teal, no orange.
3. **No gradients of any kind.** No linear, radial, conic, mesh, or text gradients. No gradient borders. No gradient overlays on images. No glow. No neon. If a design needs depth it uses a hairline border or a flat surface step, never a gradient.
4. Lime is never used for body text, never for links inside prose, and never for long strings of text on a light surface. Lime is a fill, a rule, a bar, and a state.
5. Semantic colours for success, warning, and error are drawn from the ink and lime scales only. No stock red, green, blue triad.

### 3.2 Shape

6. **No pill shapes.** Not on buttons, not on the header, not on nav items, not on chips, badges, tags, inputs, search fields, or pagination. Maximum border radius on any interactive element is **6px**. Maximum on a badge or tag is **4px**. `border-radius: 9999px` is banned from the codebase, with two exceptions only: author avatars and the loading spinner arc.
7. The header is a full width band with a hairline bottom border. It is not a floating rounded capsule and it is not detached from the viewport edges.

### 3.3 Iconography and ornament

8. **No emoji anywhere.** Not in copy, not in UI, not in MDX, not in commit messages, not in OG images, not in the README.
9. **No sparkle, no star burst, no zap, no lightning bolt, no rocket, no fire, no magic wand, no brain, no robot, no confetti.** Banned as icons, as illustrations, and as concepts.
10. Icons have **no background**. No circle behind them, no rounded square behind them, no tinted chip behind them. The icon sits bare on the surface and inherits `currentColor`.
11. Icons are stroke only, 1.5px stroke on a 24px grid, square cap, round join, no fills, no two tone.
12. No glassmorphism, no backdrop blur cards, no 3D renders, no floating dashboard mockups tilted in space, no orbiting UI fragments.

### 3.4 Typography

13. Two typefaces only. **Google Sans** for display and headings. **Inter Tight** for everything else, including UI, body, tables, and data. No third face, no serif accent, no monospace outside actual code blocks.
14. Google Sans is a licensed typeface and is not served from the Google Fonts CDN. Load it with `next/font/local` from `src/assets/fonts/` using woff2 files the operator supplies. If the files are absent at build time, fall back to `Outfit` from `next/font/google` and print a build warning. Never load Google Sans from an unofficial CDN mirror.
15. Inter Tight loads as a variable font through `next/font/google` with `display: 'swap'` and a latin subset.

### 3.5 Copy

16. **No em dashes and no en dashes in prose.** Not the long dash, not the medium dash. Rewrite the sentence, or use a comma, colon, semicolon, or full stop. This applies to every word of site copy, metadata, alt text, button labels, and MDX content.
17. Avoid hyphenated compounds in body copy where a two word form reads naturally. Write "head to head", "long form", "first party", "day to day". Hyphens remain correct and required in URL slugs, CSS properties, HTML attributes, file names, and code identifiers. Those are not prose.
18. Zero exclamation marks on the entire site.
19. No filler. Every section must carry information a reader would miss if it were deleted. If a section exists only to fill vertical space, delete the section.
20. No Lorem ipsum ever reaches a commit. Placeholder copy is written as real copy on the first pass.

### 3.6 Integrity

21. Never fabricate a price, a catalogue size, a feature, a trial length, a policy, or a date. See section 16.
22. Never fabricate press logos, awards, testimonials, user counts, or "as seen on" strips.
23. Never generate a synthetic screenshot of a third party product. Product screenshots are captured from the real product or they are omitted.
24. Never generate a synthetic photograph of a person and present them as a member of the editorial team.
25. No countdown timers, no fake scarcity, no fake stock counters, no exit intent guilt modals.

---

## 4. REFERENCE ANALYSIS

Seven references were supplied. Below is what to take from each and what to discard. Take the structure and the restraint. Discard anything that conflicts with section 3.

**Reference 1, off white personal portfolio.**
Take: the stacked panel rhythm where each band is a large soft cornered surface floating on the page ground with generous vertical breathing room; the horizontal logo strip band directly under the hero; the four column feature row with tiny outline icons above short labels and two line descriptions; the oversized centred closing call to action; the minimal footer with copyright left and links right.
Discard: pill buttons, pill nav chips, the floating name badge, the centred avatar.

**Reference 2, Melius.**
Take: the centred editorial hero where a two line headline sits above a wide full bleed visual band, followed by centred supporting copy and a single accent coloured button; the discipline of exactly one accent colour in the entire viewport; the confidence of a hero that says one thing.
Discard: the serif face, the dark pill nav, the pill buttons, the multi coloured imagery. Our hero band is monochrome imagery with a single lime object carrying the accent.

**Reference 3, minimal agency.**
Take: the split intro where a very large left headline is balanced by a short right paragraph and one button; the numbered index grid using `001` through `004`; abstract line diagrams built from circles, lines, and simple geometry as the illustration language; hairline dividers instead of card shadows; the uppercase micro label such as `/WORK`.
Discard: nothing. This reference is closest to the target and should drive the "How we test" and methodology sections.

**Reference 4, Olympus news list.**
Take: the two column article index where a left column holds the section title and a single outline button, and a right column holds a vertical stack of large rounded cards; each card carries a large headline, a date, a short excerpt set right, and an arrow glyph in the top right corner.
Discard: the floating 3D objects and the beige tint. Our surface stays inside the ink and lime system.

**Reference 5, Spline contact.**
Take: the contact page composition, an oversized uppercase statement across the full width with a diagonal arrow at the right end, a hairline rule beneath, and right aligned metadata columns for address, social, and careers.
Discard: the pure white ground. We use `#F1F1F1`.

**Reference 6, BASIC.**
Take: the bold uppercase wordmark with the registered symbol; the plain horizontal nav with no containers; the section header with a title left and a single outline `VIEW ALL` control right; the news row pattern of a left thumbnail, a large headline, a corner arrow, and a category plus date micro row; strict hairline row separators.
Discard: the all caps treatment for article titles. Our article titles are sentence case in Google Sans. Uppercase is reserved for eyebrows, micro labels, and the wordmark.

**Reference 7, Retool pricing.**
Take: the multi column comparison matrix, the sticky header row, the check list feature rows, the numbered footnote discipline beneath the table, and the secondary deep table below the summary table.
Discard: the multi coloured column headers. In our system exactly one column is highlighted, the recommended one, using a `lime-100` header fill with `ink-900` text and a 2px `lime-400` top rule. Every other column header is `surface-elevated` with a hairline border.

### 4.1 The synthesis

The site reads as an editorial publication built from **hairline ruled bands** and **large soft cornered panels**, alternating. Bands carry dense information such as tables and article rows. Panels carry statements such as the hero, the methodology, and the closing call to action. Lime appears roughly four times per page and never more: the primary button, one score bar or highlight, one active state, and the logo mark accent.

---

## 5. DESIGN SYSTEM

Implement as CSS custom properties in `src/styles/tokens.css`, then expose to Tailwind v4 through `@theme`. No hard coded hex values anywhere outside that file.

### 5.1 Colour tokens

```css
:root {
  /* Ground */
  --color-surface:          #F1F1F1; /* page */
  --color-surface-raised:   #F7F7F5; /* panels sitting on the page */
  --color-surface-elevated: #FFFFFF; /* cards, table cells, inputs */
  --color-surface-sunken:   #E9EAE5; /* wells, table headers, code */
  --color-surface-inverse:  #14150F; /* dark bands, footer option */

  /* Ink, warm neutral tuned to sit beside lime */
  --color-ink-950: #0B0C0A;
  --color-ink-900: #14150F; /* primary text, 16.4:1 on surface */
  --color-ink-800: #24261E;
  --color-ink-700: #3A3D33;
  --color-ink-600: #4E5247;
  --color-ink-500: #64685C; /* secondary text, 5.08:1 on surface */
  --color-ink-400: #8A8E82; /* decorative and icon only, never text */
  --color-ink-300: #B2B5AA;
  --color-ink-200: #D2D4CB;
  --color-ink-100: #E4E5DF;

  /* Rules */
  --color-line:        #DCDDD6; /* default hairline */
  --color-line-strong: #C4C6BC; /* table dividers, active borders */

  /* Lime, the only accent */
  --color-lime-50:  #F4FBE4;
  --color-lime-100: #E7F7C4;
  --color-lime-200: #D5F096;
  --color-lime-300: #C2E866;
  --color-lime-400: #B0DF3B; /* PRIMARY */
  --color-lime-500: #96C41F;
  --color-lime-600: #79A014;
  --color-lime-700: #5C7A10;
  --color-lime-800: #42580C;
  --color-lime-900: #2B3908;

  /* Semantic, derived only */
  --color-positive: var(--color-lime-700); /* pros, wins */
  --color-caution:  var(--color-ink-600);  /* neutral warnings */
  --color-negative: var(--color-ink-800);  /* cons, misses */
}
```

**Verified contrast. Do not regress.**

| Pair | Ratio | Use |
|---|---|---|
| `ink-900` on `surface` | 16.4:1 | Body and headings |
| `ink-500` on `surface` | 5.08:1 | Secondary text, captions, meta |
| `ink-900` on `lime-400` | 11.9:1 | Primary button label |
| `surface` on `ink-900` | 16.4:1 | Inverse band text |
| `lime-700` on `surface` | 4.6:1 | The only lime that may carry text, used sparingly |

`ink-400` and every lime lighter than `lime-700` are banned as text colours on light surfaces. Enforce it in code review.

### 5.2 Lime usage contract

Lime is allowed on:

* The primary button fill, with an `ink-900` label.
* The filled portion of a score bar or rubric bar.
* A 2px top rule on the recommended comparison column.
* The active state underline on nav and tabs, 2px.
* The logo mark crossbar in the favicon and app icon.
* A 3px left rule on an editorial callout, with a `lime-50` fill at most.
* The winner cell background in a comparison matrix, using `lime-100`.

Lime is banned on: body text, prose links, headings, card borders, full row hover backgrounds, icon strokes, and anything covering more than roughly 12 percent of a viewport at once.

### 5.3 Typography

```css
--font-display: 'Google Sans', 'Outfit', ui-sans-serif, system-ui, sans-serif;
--font-sans:    'Inter Tight', ui-sans-serif, system-ui, -apple-system, sans-serif;
```

| Token | Face | Size | Line | Tracking | Use |
|---|---|---|---|---|---|
| `display-1` | Google Sans Medium | `clamp(3.25rem, 6.2vw, 5.75rem)` | 0.96 | -0.035em | Home hero, contact statement |
| `display-2` | Google Sans Medium | `clamp(2.5rem, 4.6vw, 4rem)` | 1.00 | -0.030em | Page heroes, closing CTA |
| `h1` | Google Sans Medium | `clamp(2.25rem, 3.8vw, 3.25rem)` | 1.05 | -0.025em | Article and review titles |
| `h2` | Google Sans Medium | `clamp(1.75rem, 2.8vw, 2.5rem)` | 1.10 | -0.020em | Section headings |
| `h3` | Google Sans Medium | `1.375rem` | 1.25 | -0.015em | Sub sections, card titles |
| `h4` | Inter Tight SemiBold | `1.0625rem` | 1.35 | -0.010em | Table group labels |
| `lead` | Inter Tight Regular | `1.1875rem` | 1.60 | -0.005em | Hero and intro paragraphs |
| `body` | Inter Tight Regular | `1rem` | 1.70 | 0 | Prose |
| `body-s` | Inter Tight Regular | `0.9375rem` | 1.65 | 0 | Card copy, table cells |
| `caption` | Inter Tight Regular | `0.8125rem` | 1.50 | 0.005em | Meta, footnotes, dates |
| `eyebrow` | Inter Tight Medium | `0.75rem` | 1.00 | 0.140em | Uppercase micro labels |
| `data` | Inter Tight Medium | inherit | inherit | 0 | `font-variant-numeric: tabular-nums` |

Every number in a table, score, or price uses the `data` token so columns align optically.

### 5.4 Space, grid, radius, elevation

```css
--space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
--space-5: 20px;  --space-6: 24px;  --space-8: 32px;  --space-10: 40px;
--space-12: 48px; --space-16: 64px; --space-20: 80px; --space-24: 96px;
--space-32: 128px;

--container:      1280px;
--container-wide: 1440px;
--measure:        68ch;   /* prose max width */
--gutter:         clamp(20px, 4vw, 40px);
--section-y:      clamp(72px, 9vw, 140px);

--radius-xs:  2px;  /* tags */
--radius-sm:  4px;  /* badges, logo mark */
--radius-md:  6px;  /* buttons, inputs, selects. Hard ceiling for interactive */
--radius-lg:  10px; /* small cards */
--radius-xl:  16px; /* article cards */
--radius-2xl: 24px; /* full width panels */

--shadow-sm: 0 1px 2px rgba(20, 21, 15, 0.04);
--shadow-md: 0 1px 2px rgba(20, 21, 15, 0.04), 0 10px 30px rgba(20, 21, 15, 0.05);
```

Twelve column grid, 24px gap, `--container` max width, `--gutter` page padding. Panels may bleed to `--container-wide`. Prose is capped at `--measure` and is never full width.

No coloured shadows. No shadow larger than `--shadow-md`. Cards prefer a hairline border over a shadow, and use a shadow only when they sit on `surface-raised`.

### 5.5 Motion

```css
--dur-fast: 140ms; --dur-base: 200ms; --dur-slow: 280ms;
--ease: cubic-bezier(0.2, 0.8, 0.2, 1);
```

Allowed: opacity, `translateY` up to 12px, background colour, border colour, text underline offset, and `width` on score bars during a single on enter reveal.

Banned: scale above 1.02, rotation, blur transitions, letter by letter reveals, marquee text, scroll hijacking, parallax, auto playing carousels, animated counters used as decoration, and anything that moves without a user trigger or a single on enter reveal.

Every animation sits behind a `prefers-reduced-motion: reduce` guard that reduces it to an opacity change or removes it.

### 5.6 Focus and interaction states

* **Focus.** `outline: 2px solid var(--color-ink-900); outline-offset: 2px; border-radius: inherit`. Visible on light and on lime. Never `outline: none` without a replacement.
* **Primary button.** `lime-400` fill, `ink-900` label, `--radius-md`. Hover moves to `lime-300`. Active moves to `lime-500`. No lift, no shadow, no scale.
* **Secondary button.** Transparent fill, 1px `ink-900` border, `ink-900` label. Hover fills `ink-900` and inverts the label to `surface`.
* **Tertiary button.** Text plus a trailing arrow glyph, 1px underline at 4px offset. Hover moves the underline offset to 2px.
* **Prose link.** `ink-900` with a 1px `ink-300` underline at 3px offset. Hover switches the underline to `ink-900`. No colour change, no lime.
* **Card hover.** Border moves from `line` to `line-strong` and the corner arrow translates 2px right and 2px up. Nothing else.

---

## 6. TECH STACK

**Verify versions at install time. Do not pin to any version named in this document.** Run `npm view next version`, `npm view react version`, and `npm view tailwindcss version`, install the latest stable of each, then record the exact resolved versions in `README.md` under `## Versions`. Do not use canary, beta, or release candidate builds.

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js latest stable, App Router, React Server Components, Turbopack | Static first rendering, native metadata and sitemap APIs |
| Language | TypeScript, `strict: true`, `noUncheckedIndexedAccess: true` | Content schemas must not drift |
| Styling | Tailwind CSS v4 with CSS first `@theme` config | Tokens live in CSS, not in a JS object |
| Primitives | Radix UI unstyled primitives for Dialog, Accordion, Tabs, Popover, Tooltip | Accessibility without a template look |
| Component library | **None.** No shadcn/ui preset theme, no MUI, no Chakra, no DaisyUI, no Flowbite | Preset themes are the single biggest source of the generated look |
| Content | MDX on disk, parsed with `gray-matter`, rendered with `next-mdx-remote/rsc`, validated with `zod` | No vendor lock in, build time validation, no CMS to get approved |
| Icons | Custom in house SVG set in `src/components/icons/` | Full control, guarantees section 3.3 |
| Motion | CSS first. The `motion` library only for the interactions named in 5.5 | Keeps the bundle small |
| Forms | Server Actions plus `zod` validation, delivery through Resend | No third party embed, no iframe |
| Analytics | Plausible or Vercel Analytics, cookieless | No consent banner debt, faster approval |
| Search | Build time JSON index plus `fuse.js` on the client, lazy loaded | No search backend |
| Testing | Playwright smoke suite plus `@axe-core/playwright` | Accessibility is a launch gate |
| Quality | ESLint flat config, Prettier, `tsc --noEmit`, `knip` for dead code | Runs in CI on every push |
| Hosting | Vercel, static wherever possible, ISR only where it earns its place | |

**Explicitly not used:** any runtime CSS in JS, jQuery, Bootstrap, AOS, Swiper, Lottie, three.js, Spline embeds, a headless CMS, or a database. The site is files, code, and a build.

---

## 7. REPOSITORY STRUCTURE

```
harlowe/
├─ content/
│  ├─ source/                  # operator supplied raw facts, never rendered directly
│  │  └─ audiobooks-com.md
│  ├─ platforms/               # one MDX file per platform, structured frontmatter
│  ├─ comparisons/             # editorial overrides only, tables are derived
│  ├─ alternatives/
│  ├─ blog/
│  ├─ authors/
│  └─ legal/
├─ public/
│  ├─ brand/                   # logo svg, favicon set, platform marks
│  ├─ images/                  # editorial imagery, AVIF plus WebP
│  └─ screenshots/             # real captured product screenshots only
├─ src/
│  ├─ app/
│  │  ├─ (site)/
│  │  │  ├─ page.tsx                       # home
│  │  │  ├─ reviews/page.tsx
│  │  │  ├─ reviews/[slug]/page.tsx
│  │  │  ├─ compare/page.tsx
│  │  │  ├─ compare/[slug]/page.tsx
│  │  │  ├─ alternatives/page.tsx
│  │  │  ├─ alternatives/[slug]/page.tsx
│  │  │  ├─ blog/page.tsx
│  │  │  ├─ blog/[slug]/page.tsx
│  │  │  ├─ about/page.tsx
│  │  │  ├─ how-we-review/page.tsx
│  │  │  ├─ editorial-policy/page.tsx
│  │  │  ├─ affiliate-disclosure/page.tsx
│  │  │  ├─ contact/page.tsx
│  │  │  ├─ privacy/page.tsx
│  │  │  ├─ terms/page.tsx
│  │  │  └─ search/page.tsx
│  │  ├─ go/[slug]/route.ts                # affiliate redirect, noindex
│  │  ├─ api/subscribe/route.ts
│  │  ├─ opengraph-image.tsx               # code generated, per route
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ rss.xml/route.ts
│  │  ├─ not-found.tsx
│  │  ├─ error.tsx
│  │  └─ layout.tsx
│  ├─ components/
│  │  ├─ primitives/    # Button, Input, Badge, Tag, Rule, Panel, Container
│  │  ├─ layout/        # Header, Footer, Nav, MobileMenu, Section, Breadcrumbs
│  │  ├─ editorial/     # ArticleRow, ArticleCard, AuthorBox, Prose, Callout, Toc
│  │  ├─ platform/      # ScoreCard, RubricBars, SpecTable, ProsCons, PriceMath
│  │  ├─ compare/       # MatrixTable, HeadToHead, WinnerCell, CategoryBreakdown
│  │  ├─ commerce/      # AffiliateLink, DisclosureInline, DisclosureBanner
│  │  ├─ icons/
│  │  └─ seo/           # JsonLd components
│  ├─ config/
│  │  ├─ brand.ts       # name, tagline, legal entity, address, socials
│  │  ├─ nav.ts
│  │  ├─ affiliates.ts  # every outbound partner id in one place
│  │  └─ site.ts        # url, locale, defaults
│  ├─ lib/
│  │  ├─ content/       # loaders, zod schemas, mdx pipeline
│  │  ├─ scoring.ts     # pure weighted score function
│  │  ├─ seo.ts         # metadata builders, json ld builders
│  │  └─ utils/
│  ├─ styles/
│  │  ├─ tokens.css
│  │  └─ globals.css
│  └─ assets/fonts/
├─ tests/e2e/
├─ IMAGE_PROMPTS.md
├─ PROMPT.md
├─ OPEN_ITEMS.md
└─ README.md
```

---

## 8. CONTENT ARCHITECTURE

### 8.1 The rule that prevents drift

Comparison tables, alternative rankings, home page rankings, and every price shown anywhere are **derived from the platform records**. Nothing is hand typed twice. If a platform changes its price, one field changes in one file and every surface on the site updates.

### 8.2 Platform schema

`content/platforms/*.mdx`, validated by `zod` at build time. A schema failure fails the build.

```yaml
---
slug: audiobooks-com
name: Audiobooks.com
shortName: Audiobooks.com
category: subscription          # subscription | credit | alacarte | library | included
country: US
website: https://www.audiobooks.com
affiliateKey: audiobooks-com    # resolves through config/affiliates.ts
logo: /brand/platforms/audiobooks-com.svg
oneLine: ""                     # 12 to 16 words, appears in cards and tables
verdict: ""                     # 45 to 60 words, appears in the score card
scores:                         # 0 to 10, one decimal, each defended in the body
  catalog: null
  value: null
  app: null
  narration: null
  flexibility: null
  devices: null
  transparency: null
pricing:
  currency: USD
  freeTrialDays: null
  plans:
    - name: ""
      priceMonthly: null
      priceAnnual: null
      creditsPerMonth: null
      includes: []
catalog:
  totalTitles: null
  exclusives: null
  includedListening: null       # any all you can listen tier
features:
  offlineDownload: null
  creditRollover: null
  creditExpiryMonths: null
  cancelAnytime: null
  refundWindow: null
  familySharing: null
  playbackSpeedRange: null
  sleepTimer: null
  bookmarking: null
  platforms: []                 # ios, android, web, carplay, android-auto, sonos, alexa
pros: []                        # 4 to 6, each a full sentence, each verifiable
cons: []                        # 3 to 5, honest, never softened into a pro
bestFor: []                     # 3 reader profiles
notFor: []                      # 2 reader profiles
lastVerified: 2026-09-06
sources:
  - label: ""
    url: ""
---

Long form review body in MDX.
```

`null` is a first class value. A `null` renders as `Not verified` in the UI with a tooltip explaining that we have not confirmed it. It never renders as a guess.

### 8.3 Other schemas

* **Author.** `name`, `role`, `bio` at 40 to 70 words, `credentials`, `avatar`, `email`, `linkedin`, `since`. A real person. See section 15.
* **Blog post.** `title`, `slug`, `description` at 140 to 158 characters, `author`, `published`, `updated`, `category`, `tags`, `hero`, `heroAlt`, `readingTime` computed, `featured`, `relatedPlatforms`.
* **Comparison.** `slug` as `a-vs-b`, `platformA`, `platformB`, `winner`, `verdict`, `categoryNotes` keyed by rubric category, `faq`. The table itself is derived.
* **Alternatives.** `slug`, `targetPlatform`, `intro`, `rankedSlugs` in order, `whyNotes` keyed by slug, `faq`.

---

## 9. THE SCORING RUBRIC

This is the intellectual property of the site and the strongest single signal to an affiliate reviewer that we are a real publication. It is published in full at `/how-we-review` and linked from every score.

Seven categories, each scored 0 to 10, weights summing to 100.

| # | Category | Weight | What it measures |
|---|---|---|---|
| 01 | Catalogue depth and exclusives | 20 | Total titles, breadth across genres, exclusive originals, new release lag |
| 02 | Price and value per hour | 20 | Real cost per book and per listening hour on the cheapest sensible plan |
| 03 | App and listening experience | 15 | Player controls, library management, sync reliability, search quality |
| 04 | Narration and audio standards | 10 | Production quality, narrator credits, sample availability, bitrate |
| 05 | Membership flexibility | 15 | Credit rollover, credit expiry, pause, cancellation friction, refunds |
| 06 | Device and offline coverage | 10 | Platform count, CarPlay and Android Auto, smart speakers, offline reliability |
| 07 | Transparency and support | 10 | Clear terms, honest renewal notices, support response, ownership after cancellation |

`src/lib/scoring.ts` exports a single pure function:

```ts
export const RUBRIC = [
  { key: 'catalog',      label: 'Catalogue depth and exclusives', weight: 20 },
  { key: 'value',        label: 'Price and value per hour',       weight: 20 },
  { key: 'app',          label: 'App and listening experience',   weight: 15 },
  { key: 'narration',    label: 'Narration and audio standards',  weight: 10 },
  { key: 'flexibility',  label: 'Membership flexibility',         weight: 15 },
  { key: 'devices',      label: 'Device and offline coverage',    weight: 10 },
  { key: 'transparency', label: 'Transparency and support',       weight: 10 },
] as const;

export function computeScore(scores: Record<RubricKey, number>): number;
// returns a number rounded to one decimal, 0 to 10
```

Display as `8.4` in a large `display-2` numeral with `/ 10` in `caption` beside it. Never as five stars. Never as a percentage. Never as an emoji.

**Score integrity rules.** No platform scores 10 in any category. No platform scores below 4 unless the review body proves the failure. Every category score is defended by at least one sentence in the review body. Scores change only alongside a dated changelog entry.
---

## 10. INFORMATION ARCHITECTURE

```
/                              Home
/reviews                       Review index, ranked and filterable
/reviews/[slug]                Platform review
/compare                       Comparison hub
/compare/[a]-vs-[b]            Head to head
/alternatives                  Alternatives hub
/alternatives/[slug]           Best alternatives to a named platform
/blog                          Editorial index
/blog/[slug]                   Post
/search                        Client side search
/about                         The publication and the people
/how-we-review                 Methodology and rubric
/editorial-policy              Independence, corrections, sourcing
/affiliate-disclosure          Commercial relationships in full
/contact                       Contact form plus entity details
/privacy                       Privacy notice, includes CCPA and CPRA rights
/terms                         Terms of use
/go/[slug]                     Outbound affiliate redirect, 302, noindex, nofollow
/sitemap.xml  /robots.txt  /rss.xml
```

**Header nav, exactly five items:** Reviews, Compare, Alternatives, Blog, About. Right side holds one primary button, `See the rankings`, plus a search trigger. No dropdown megamenu. No `Get started`. No login.

**Footer, four columns:** Reviews, Compare, Publication, Legal. Below them a hairline rule, then the affiliate disclosure sentence, the copyright line left, and social links right, matching reference 1.

**URL rules.** Lowercase, hyphen separated, no dates, no `/p/` or `/post/` segments, no trailing slash, no uppercase, no stop words where they add nothing. Comparison slugs are alphabetical so `audible-vs-audiobooks-com` never also exists as `audiobooks-com-vs-audible`. If a reader hits the reverse, 301 to the canonical order.

---

## 11. PAGE SPECIFICATIONS

Every page below is specified section by section. Build them in this order. Copy is written at the same time as the markup, never after.

### 11.1 Home

1. **Header.** Full width band, 72px tall, hairline bottom border, `surface` background at rest. On scroll past 80px the background becomes `surface-elevated` and the border darkens to `line-strong`. Left: logo lockup. Centre or left aligned: the five nav items in `body-s`, active item carries a 2px `lime-400` underline. Right: search glyph and the primary button. Mobile: a two line menu glyph opening a full screen overlay with `display-2` sized nav items and the primary button pinned to the bottom.

2. **Hero.** Centred, on a `surface-raised` panel with `--radius-2xl`, inset from the page edges, echoing reference 1 and reference 2. Order: eyebrow micro label reading `2026 RANKINGS`, then a two line `display-1` headline, then a `lead` paragraph of 22 to 28 words, then two buttons side by side, primary lime and secondary outline, then a single line of proof in `caption`.
   Headline: `Every audiobook service, tested and ranked.`
   Lead: `We subscribe, listen, and cancel on our own money, then score each platform against seven weighted criteria we publish in full.`
   Buttons: `See the 2026 rankings` and `How we test`.
   Proof line: `14 platforms tracked. 7 weighted criteria. No paid placements.` Every number must be true at launch. Update it from the content layer, do not hard code it.

3. **Ranking band.** Directly beneath the hero, a full width band on `surface` with hairline top and bottom rules. Three columns on desktop showing the top three platforms: rank numeral in `display-2` `ink-200`, platform mark, name, score in `data`, one line verdict, price from, and a tertiary link. The number one card carries a 2px `lime-400` top rule. Below the three, a single tertiary link, `See all 14 reviews`.

4. **Coverage strip.** Reference 1 logo band, adapted honestly. Label it `Platforms we track` in `eyebrow`, then a single row of platform wordmarks in `ink-400`, greyscale, no colour, no logos we have no right to imply endorsement from. It is a coverage statement, not a press strip.

5. **How we test.** Reference 3 layout. Left: `h2` reading `We score every platform the same way.` Right: a 55 word paragraph and a secondary button to `/how-we-review`. Beneath, a four column grid numbered `001` to `004` with an abstract line diagram, a title, and two lines of copy each. The four steps: `Subscribe and pay`, `Listen and log`, `Read the terms`, `Score and publish`.

6. **Featured comparisons.** Reference 4 layout. Left column: `h2` reading `Head to head` plus a secondary `View all` button. Right column: three stacked cards at `--radius-xl` on `surface-elevated` with a hairline border. Each card holds a `h3` title, both scores in `data` separated by a thin vertical rule, a 20 word excerpt, and a corner arrow.

7. **Latest analysis.** Reference 6 layout. Section header with title left and outline `VIEW ALL` right. Then five rows separated by hairlines. Each row: a 200 by 130 thumbnail left, a `h3` sentence case headline, a corner arrow, and a `caption` row carrying category and date.

8. **Methodology proof band.** Full width `surface-inverse` band. `h2` in `surface` colour reading `Seven criteria. One hundred points. Published in full.` Beneath it, the seven rubric rows rendered as a compact list with the label left and the weight right in `data`, separated by hairlines at 12 percent opacity. One secondary button, inverted.

9. **Newsletter.** A `surface-raised` panel. `h3`, one line of honest copy stating frequency and content, a single email input at `--radius-md`, and a primary button reading `Subscribe`. Beneath, a `caption` line: `One email a month. Unsubscribe in one click. We never sell your address.` No incentive, no popup, no exit intent.

10. **Closing statement.** Reference 5. Full width `display-1` statement reading `Start with the rankings.` with a diagonal arrow glyph at the right end, a hairline rule beneath, and a primary button. No image, no ornament.

11. **Footer.** As specified in section 10.

### 11.2 Review index, `/reviews`

Page hero with `display-2` title, a 40 word lead, and the count of reviews pulled from the content layer. A filter row of rectangular toggles at `--radius-sm` for category and price band, plus a sort select for score, price, and recently updated. Filtering is a client component and updates the URL query so results are shareable. Below, the full ranked list as rows: rank, mark, name, score with a rubric micro bar, one line verdict, price from, last verified date, and a corner arrow. Rows are hairline separated, never boxed.

### 11.3 Review, `/reviews/[slug]`

1. Breadcrumb.
2. `h1` title in the form `Audiobooks.com review 2026` and a `lead` of 30 to 40 words.
3. Byline row: author avatar, name linked to their page, `Published` and `Last verified` dates, reading time.
4. **Inline disclosure** immediately above the first affiliate link, never below it. See 15.2.
5. **Verdict card.** A `surface-elevated` panel, `--radius-xl`, hairline border. Left: the score as a large numeral with `/ 10`, then the seven rubric bars, each a 4px track in `ink-200` with a `lime-400` fill and the numeric value in `data` at the right. Right: `Best for` list, `Price from`, `Free trial`, `Credits`, and the primary affiliate button.
6. Sticky jump nav appearing after the verdict card, listing the body sections. Hairline bottom border, active item underlined in lime.
7. **At a glance** spec table, two columns, hairline rows, `data` numerals, every unverified field rendered as `Not verified`.
8. **Pros and cons.** Two columns, no boxes, hairline vertical divider. Pros marked with a bare check glyph in `lime-700`, cons with a bare minus glyph in `ink-800`. No coloured chips behind them.
9. Body sections in this order, each 250 to 450 words: `Pricing and plans`, `What is in the catalogue`, `The app and the listening experience`, `Narration and audio quality`, `Credits, rollover, and cancellation`, `What happens to your books if you leave`, `Support and transparency`.
10. **Price math block.** A short worked example: what twelve months actually costs, and the cost per finished book at typical listening volume. Rendered from the pricing data, not typed.
11. **Who it suits, who should skip.** Two short lists.
12. **Alternatives.** Three cards linking to the alternatives page and two comparisons.
13. **FAQ.** Six to eight questions in a Radix Accordion, hairline separated, plus `FAQPage` structured data.
14. **Verdict and call to action.** Two sentence close, the score restated, one primary affiliate button and one secondary link to the comparison hub.
15. **Author box, methodology link, changelog.** The changelog is a dated list of every score or fact change. This single component does more for affiliate approval than any design decision on the page.

### 11.4 Comparison, `/compare/[a]-vs-[b]`

Head to head hero showing both marks either side of a thin vertical rule, both scores, and the winner stated in one sentence. A 60 word verdict. Then the **matrix table** built on reference 7: sticky first column carrying the criterion, one column per platform, the recommended column with a `lime-100` header and a 2px `lime-400` top rule, cells that win a row carrying a `lime-100` background, and numbered footnotes beneath the table for every claim that needs a source. Then a category by category breakdown, seven blocks, each with both bars, both numbers, and 60 to 90 words of reasoning. Then the price math for both over twelve months. Then `Pick A if` and `Pick B if` lists. Then FAQ, then two calls to action of equal visual weight. Neither button may be visually louder than the other. That symmetry is the honesty signal.

### 11.5 Alternatives, `/alternatives/[slug]`

`h1` in the form `The best Audible alternatives in 2026`. A 60 word intro that says plainly why someone leaves the target platform. A ranked list of five to seven platforms, each an entry with rank numeral, mark, name, score, a 45 word case, one specific reason it beats the target, one honest drawback, price from, and a call to action. Then a compact comparison table of the target against the top three. Then `How we picked`, linking to the methodology. Then FAQ.

### 11.6 Blog post, `/blog/[slug]`

Editorial layout at `--measure` with a desktop table of contents pinned in the left margin, no box, hairline left rule, active heading in `ink-900` and the rest in `ink-500`. Hero image at 16:9 with a `caption` credit beneath. Byline row identical to the review template. Prose styling: `h2` with 48px top margin and a hairline rule above, `h3` with 32px, paragraphs at `body`, lists with a 1em hanging indent and a `ink-300` marker, blockquote as a 3px `ink-900` left rule with no italic and no quotation glyph, tables inheriting the site table style, and callouts as a 3px `lime-400` left rule on `lime-50` with an `eyebrow` label. Related posts as three reference 6 rows at the end. Author box, updated date, and a share row using bare glyphs.

### 11.7 Publication pages

* **About.** Reference 5 style oversized statement, then what the publication is in 150 words, then the editorial team as a three column grid of real people with real bios, then `How we make money` in three sentences linking to the disclosure, then the ownership and contact block.
* **How we review.** The full rubric as a table with weights, then a section per criterion explaining exactly what earns a 9 and what earns a 4, then the testing protocol, then how often we reverify, then the correction policy.
* **Editorial policy.** Independence, no paid placements, no sponsored reviews, how commercial relationships are walled off from scores, sourcing standards, correction and update policy with a public changelog.
* **Affiliate disclosure.** Full detail, section 15.3.
* **Contact.** Reference 5 layout. `LET US KNOW` in `display-1` with a diagonal arrow, hairline rule, then right aligned columns for the postal address, the email addresses split by purpose, and a response time commitment. A working form beneath: name, email, subject select, message, honeypot, submit. Server Action, `zod` validated, rate limited, delivered by Resend, with a real success and error state.
* **Privacy and Terms.** Written for a US entity. Privacy covers analytics, affiliate cookies, the newsletter, data retention, and CCPA plus CPRA rights with a working request address. Terms cover use, intellectual property, disclaimers on financial and purchasing decisions, and governing law naming a US state.

### 11.8 System pages

`not-found.tsx`: `display-1` `404`, one useful sentence, and three links to the highest value pages. No illustration of a lost astronaut. `error.tsx`: the same restraint plus a retry action. Empty search state: a sentence and three suggested queries.

---

## 12. COMPONENT INVENTORY

Build these, in this order, each with a `.stories`-free but visually verified pass. Every component is typed, every component has a `className` merge, none of them accept arbitrary colour props.

**Primitives.** `Button` with variants `primary`, `secondary`, `tertiary` and sizes `sm`, `md`, `lg`. `Input`, `Textarea`, `Select`, `Checkbox`. `Badge` and `Tag`, both at `--radius-xs` maximum. `Rule` for hairlines. `Panel` for the soft cornered surfaces. `Container` and `Section` for the layout rhythm. `Eyebrow`. `ArrowGlyph` with `direction` and `size`.

**Layout.** `Header`, `Nav`, `MobileMenu`, `Footer`, `Breadcrumbs`, `SectionHeader` with the title left and a single action right, `JumpNav`.

**Editorial.** `ArticleRow` (reference 6), `ArticleCard` (reference 4), `Prose`, `Toc`, `AuthorBox`, `Byline`, `Callout`, `FigureWithCredit`, `RelatedPosts`, `Changelog`, `LastVerified`.

**Platform.** `ScoreNumeral`, `RubricBars`, `VerdictCard`, `SpecTable`, `ProsCons`, `PriceMath`, `PlatformMark`, `PlatformRow`, `RankNumeral`.

**Compare.** `MatrixTable` with a sticky first column and horizontal scroll under 900px, `WinnerCell`, `HeadToHeadHero`, `CategoryBreakdown`, `FootnoteList`.

**Commerce.** `AffiliateLink`, `DisclosureInline`, `DisclosureFooter`, `CtaBand`.

**SEO.** `JsonLd` plus typed builders for `Organization`, `WebSite`, `BreadcrumbList`, `Article`, `Review`, `FAQPage`, `ItemList`, `Person`.

**Icons.** Draw exactly these, no more: `arrow-up-right`, `arrow-right`, `check`, `minus`, `plus`, `chevron-down`, `search`, `menu`, `close`, `external`, `mail`, `clock`, `calendar`, `device-phone`, `device-car`, `device-speaker`, `headphones`, `download`, `refresh`, `shield`, `document`, `chart-bars`. Every one 24 by 24, 1.5px stroke, `currentColor`, no fill, no background.

---

## 13. COPYWRITING STANDARD

The copy is the product. It carries more weight for affiliate approval than any component in section 12.

### 13.1 Mechanics

* American English. `analyze`, `catalog` in prose even though the rubric label uses the British spelling in the schema key, so keep the schema key and write the visible label as `Catalog depth and exclusives` for US readers. Be consistent once chosen.
* USD, `$14.95` format, always with the currency symbol on first use in a section.
* Dates as `September 6, 2026` in prose and ISO in `datetime` attributes.
* Numbers under ten spelled out in prose, numerals everywhere in tables, scores, and prices.
* Sentence case for every heading and every button. No Title Case, no ALL CAPS outside `eyebrow`.
* Second person for the reader, first person plural for the publication.
* Paragraphs of two to four sentences. Never a wall.

### 13.2 Structure of a claim

Every factual claim follows: **claim, number, date, source.** Example shape, not sample text to copy: state what the plan includes, give the price, state when we verified it, and link the source in the footnote list. A claim without a date does not ship.

### 13.3 Banned words and constructions

Reject any draft containing: unlock, elevate, seamless, game changer, dive in, delve, landscape as a metaphor, tapestry, testament, robust, leverage as a verb, cutting edge, empower, supercharge, unleash, revolutionize, journey, level up, harness, navigate the world of, in today's fast paced world, whether you are a X or a Y, look no further, the bottom line is, at the end of the day, it is worth noting that, when it comes to, more than just, not just X but Y, ultimate guide, comprehensive guide, everything you need to know, we have got you covered, buckle up, let us break it down.

Also banned: rhetorical questions as an opening line, a three item parallel list used as a rhythmic crutch, starting three consecutive sentences with the same word, any sentence that could sit unchanged on a different site in a different category.

### 13.4 What good looks like

A good sentence on this site contains a number, a name, or a consequence. If a sentence contains none of those three, cut it and see whether the paragraph got worse. Usually it got better.

---

## 14. SEO SPECIFICATION

### 14.1 Metadata

Use the Next.js Metadata API. `src/lib/seo.ts` exports `buildMetadata()` so no route writes raw metadata objects.

* **Title format.** `{Page title} · Harlowe`. The separator is a middle dot, never a dash. Titles stay under 60 characters including the suffix.
* **Description.** 140 to 158 characters, written for a human, contains the primary query naturally, ends without a call to action.
* **Canonical** on every page, absolute, from `config/site.ts`.
* **Open Graph and Twitter** on every page. `og:type` is `website` for hubs and `article` for reviews and posts.
* **Robots.** `index, follow` everywhere except `/go/*`, `/search`, and any paginated duplicate, which are `noindex, follow`.
* **Language.** `en-US`, with `hreflang` self reference only.

### 14.2 Open Graph images

Generate them in code with `next/og` `ImageResponse`, not with an image model, so the text is always correct and always current. Template: `surface` background, the wordmark top left, the page title in Google Sans at `display-2` scale, the score numeral bottom right on a `lime-400` square for reviews, and the tagline in `caption` bottom left. 1200 by 630. One template, three variants: default, review, comparison.

### 14.3 Structured data

Emit as `application/ld+json` from typed builders. Validate every type against the Rich Results test before launch.

* `Organization` and `WebSite` with `SearchAction`, once, in the root layout.
* `BreadcrumbList` on every page below the root.
* `Review` nested on a `Product` or `SoftwareApplication` for platform reviews, with `reviewRating` using our 0 to 10 scale declared as `bestRating: 10` and `worstRating: 0`, and `author` as an `Organization`.
* `ItemList` on the review index and every alternatives page, in rank order.
* `Article` on blog posts with `author` as a `Person` linked to the author page, `datePublished`, `dateModified`.
* `FAQPage` on any page with a real FAQ block. Never on a page without visible questions.
* `Person` on author pages with `jobTitle`, `sameAs`, and `knowsAbout`.

Do not mark up anything the reader cannot see. That is the fastest way to lose rich results and to look untrustworthy to a reviewer.

### 14.4 Internal linking

A hub and spoke model, enforced in the templates rather than left to the writer.

* Every review links to at least three comparisons, one alternatives page, and two blog posts.
* Every comparison links to both underlying reviews and one alternatives page.
* Every alternatives page links to every platform it ranks.
* Every blog post links to at least two reviews and one comparison.
* Anchor text is descriptive and varied. Never `click here`, never a bare URL, never the same anchor text twice on one page pointing to the same target.

### 14.5 Technical

* `sitemap.ts` generating every indexable route with `lastModified` from content frontmatter, split into a sitemap index if it exceeds 2,000 URLs.
* `robots.ts` allowing everything except `/go/`, `/api/`, and `/search`.
* `rss.xml` for the blog, full text, with correct `pubDate`.
* Static generation for every content route. `generateStaticParams` everywhere. No client side data fetching for content.
* Images through `next/image` with explicit `width`, `height`, correct `sizes`, `priority` only on the LCP element, AVIF first with WebP fallback, and alt text that describes the image rather than repeating the heading.
* Fonts self hosted through `next/font` with `preload` on the display face only, `size-adjust` tuned so the fallback does not shift layout.
* No layout shift from the sticky header, the score bars, or the ad free page. Reserve every dimension.

### 14.6 Budgets, enforced in CI

| Metric | Budget |
|---|---|
| Largest Contentful Paint, mobile, throttled | under 2.0s |
| Cumulative Layout Shift | under 0.05 |
| Interaction to Next Paint | under 200ms |
| First party JavaScript, home and review routes, gzipped | under 120KB |
| Total page weight, review route | under 900KB |
| Lighthouse Performance, Accessibility, Best Practices, SEO | 95 or higher, each |

A pull request that regresses any budget does not merge.

---

## 15. AFFILIATE COMPLIANCE AND APPROVAL

Read this section twice. Affiliate applications are rejected for compliance and thinness, almost never for design.

### 15.1 The link layer

Every outbound partner link goes through one component and one config file. No raw partner URL appears in MDX or in a page.

```ts
// src/config/affiliates.ts
export const AFFILIATES = {
  'audiobooks-com': {
    label: 'Audiobooks.com',
    url: '',            // filled after approval, empty until then
    network: '',        // filled after approval
    disclosure: 'We earn a commission if you subscribe through this link.',
    active: false,      // false renders a plain link to the merchant, no tracking
  },
} as const;
```

`AffiliateLink` behaviour:

* Renders `rel="sponsored nofollow noopener noreferrer"` and `target="_blank"`.
* Routes through `/go/[slug]`, which issues a 302 and carries `X-Robots-Tag: noindex, nofollow`.
* Fires one analytics event with the slug and the placement, nothing personal.
* When `active` is false, it links directly to the merchant with no tracking parameters, so the site is honest and fully functional before approval. Nothing about the page layout changes at approval time.

### 15.2 Disclosure placement

Three layers, all required.

1. **Inline, above the first affiliate link on the page,** never below it and never only in the footer. One sentence in `caption` on a `surface-sunken` band with a 3px `ink-900` left rule: `Harlowe earns a commission when you subscribe through links on this page. It never changes our scores. Read the full disclosure.` The last phrase links to `/affiliate-disclosure`.
2. **Footer,** site wide, one sentence, on every page.
3. **Dedicated page** at `/affiliate-disclosure`, linked from the header of every review and from the footer.

This satisfies the FTC endorsement guides, 16 CFR Part 255, on clear and conspicuous placement. Do not hide the disclosure behind an accordion, do not set it below `caption` size, and do not set it in `ink-400`.

### 15.3 What the disclosure page must say

Who owns the site and where the entity is registered. Which programs the site participates in. That commissions do not influence scores, and the specific mechanism that keeps them separate, namely that scores are computed by the published rubric from recorded observations. That the site pays for its own subscriptions. That some platforms have no affiliate program and are still reviewed and can still win. How a reader can report a factual error, with a working address and a response time.

### 15.4 Pre application checklist

The affiliate application is submitted only when every line is true.

* [ ] A custom domain on HTTPS with no parking page in history, live for at least two weeks.
* [ ] Branded email on the domain, used in the contact page and on author profiles.
* [ ] At least 6 full reviews at 1,800 words or more, each with original observations.
* [ ] At least 6 comparison pages with complete matrices.
* [ ] At least 4 alternatives pages.
* [ ] At least 10 blog posts at 1,200 words or more.
* [ ] The Audiobooks.com review is the most thorough page on the site.
* [ ] About, Contact, Privacy, Terms, Editorial Policy, How We Review, and Affiliate Disclosure all live and all written specifically for this site.
* [ ] A named editorial team of real people with real bios and working links.
* [ ] A US postal address and a working contact form that delivers mail.
* [ ] No broken links, no 404s in the sitemap, no placeholder text anywhere.
* [ ] Google Search Console and Bing Webmaster verified, sitemap submitted, at least some pages indexed.
* [ ] Analytics installed and reporting.
* [ ] Lighthouse at 95 or above on the four categories, on mobile.
* [ ] No competing affiliate banners, no display ad network, no popups.
* [ ] The site has a clear traffic story to state in the application, even if it is small and honest.

### 15.5 Things that get an application rejected

Auto generated content with no evidence of testing. Copied merchant marketing copy. Coupon and deal spam. Adult, gambling, or pirated content adjacency, including any mention of free download sites for copyrighted audiobooks. Trademark use in the domain name. Cloaked links. Missing privacy policy. A contact form that does not work. A site that is clearly a template with the platform names swapped in.

### 15.6 Positioning Audiobooks.com

Audiobooks.com is the commercial priority, so treat it as the flagship review and give it the most depth, the best imagery, and the most internal links. Do not give it an unearned score. A review that scores every platform highly is worthless to a reader and transparent to an affiliate manager. Rank it where the rubric puts it, write the most complete and most useful page about it on the open web, and let the depth do the work.
---

## 16. FACTS PROTOCOL

The single largest risk in this build is a confident, invented number. One wrong price on the flagship review is enough to fail an affiliate review and to destroy reader trust. Treat facts as a typed system, not as prose.

### 16.1 Source intake

The operator supplies raw factual material for each platform as a plain markdown file in `content/source/`, one per platform, for example `content/source/audiobooks-com.md`. That file is the only permitted origin for a factual claim about that platform. It is never rendered to the site. It exists so that a claim can be traced.

Before writing any platform content, read the matching source file end to end and extract every hard fact into the frontmatter schema in section 8.2. Then write the body from the extracted fields, not from memory.

### 16.2 The three states of a fact

| State | Meaning | How it renders |
|---|---|---|
| Verified | Present in the source file, or observed first hand during testing, and dated | The value, with `lastVerified` shown on the page |
| Unverified | Not present in the source file and not observed | The literal string `Not verified`, with a tooltip explaining why |
| Changed | Previously published, now different | The new value, plus a dated entry in the page changelog |

There is no fourth state. There is no "probably". There is no "typically around".

### 16.3 Hard rules

1. If a number is not in the source file and you did not observe it, it is `null`. Write `Not verified`. Do not estimate, do not average, do not carry a figure over from another platform.
2. Every platform record carries `lastVerified`. The UI shows it on the review page, in the spec table, and in every comparison matrix footer.
3. Every price and every catalogue figure is footnoted with a `sources` entry pointing at the merchant page it came from.
4. Any statement about a policy, such as credit rollover, credit expiry, refunds, or what happens to purchased titles after cancellation, must quote or paraphrase the merchant terms and must link to them.
5. Comparative superlatives require arithmetic. "Cheapest per hour" is allowed only when the price math block computes it from the pricing data on the page.
6. If the source file is missing at build time, the build prints a warning listing the affected platform and every field that fell back to `Not verified`. It does not silently pass.

### 16.4 Verification cadence

Pricing and plan fields are reverified every 60 days. Catalogue figures every 90 days. Policy fields every 90 days. Add a `npm run verify:report` script that lists every platform whose `lastVerified` is older than its cadence, so the operator has a work queue instead of a guess.

---

## 17. ACCESSIBILITY

WCAG 2.2 AA is a launch gate, not an improvement backlog. It is also a quality signal an affiliate reviewer notices even without naming it.

* Semantic landmarks: one `header`, one `nav` with an accessible name, one `main`, one `footer`, `article` for editorial content, `aside` for the table of contents.
* A visible skip link as the first focusable element, styled in the system, not hidden off screen with no visible state.
* Heading order never skips a level. Exactly one `h1` per page.
* Every interactive element reachable and operable by keyboard, in a logical order, with the focus style from 5.6. Test the mobile menu, the accordion, the filter toggles, and the sticky jump nav specifically.
* The mobile menu traps focus while open, restores focus to the trigger on close, and closes on Escape.
* Tables use `th` with `scope`, a `caption` that may be visually hidden, and a horizontal scroll container that is itself focusable with `tabindex="0"` and an accessible name so keyboard users can scroll it.
* Colour is never the only signal. A score bar always carries its number. A winner cell always carries a text or glyph marker, not just a `lime-100` fill.
* Touch targets of at least 44 by 44 CSS pixels, including in the footer and the filter row.
* Images: meaningful alt text, or `alt=""` when decorative. Never alt text that repeats the adjacent heading. Never `image of`.
* Forms: real `label` elements, `aria-describedby` for help and error text, errors announced in a live region, and a success state that moves focus.
* `prefers-reduced-motion` honoured everywhere, per 5.5.
* Run `@axe-core/playwright` against every route template in CI. Zero violations at serious or critical severity.

---

## 18. ANALYTICS, FORMS, AND INFRASTRUCTURE

* **Analytics.** Cookieless, so no consent banner is required for it. Track page views, outbound affiliate clicks by slug and placement, newsletter submissions, and search queries. Track nothing personal, set no third party cookie, and say all of that in the privacy notice.
* **Newsletter.** Double opt in. Store nothing beyond the address and the confirmation timestamp. One click unsubscribe in every email. State the frequency on the form and keep to it.
* **Contact form.** Server Action, `zod` schema, a honeypot field plus a minimum time to submit check, rate limited by IP, delivered through Resend to a branded address, with a real success state and a real error state. No captcha.
* **Environment.** `.env.example` committed with every key documented. Never commit a real key. Validate environment variables at boot with `zod` so a missing key fails fast and loudly.
* **Errors.** A top level error boundary, a route level error boundary, and a `not-found` per segment where it helps. No stack traces in production.
* **Security headers.** Content Security Policy, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` locking down what the site does not use.
* **Redirects.** `next.config` handles the reverse comparison slug 301s and any legacy paths.

---

## 19. QUALITY GATES

CI runs on every push and blocks merge on failure.

```
npm run typecheck     # tsc --noEmit, zero errors
npm run lint          # eslint, zero warnings
npm run format:check  # prettier
npm run content:check # zod validation of every content file, plus the fact protocol warnings
npm run test:e2e      # playwright smoke plus axe
npm run build         # must succeed with zero warnings
npm run lhci          # lighthouse budgets from 14.6
npm run knip          # no dead exports, no unused dependencies
```

Add a custom lint rule or a `content:check` assertion that fails the build on: an em dash or en dash in any MDX body or frontmatter string, an emoji anywhere in `content/` or `src/`, the string `9999px` in any stylesheet, and a hex colour literal outside `tokens.css`.

That last set of four checks is what actually keeps the promises in section 3 after the tenth commit.

---

## 20. BUILD PHASES

Do not run ahead. Each phase has an exit condition.

**Phase 0, foundation.** Scaffold the app with the verified latest stable versions. Configure TypeScript strict, ESLint, Prettier, Tailwind v4, the token file, both fonts, and the CI pipeline. Exit condition: a blank page renders at `#F1F1F1` with both faces loading and CI green.

**Phase 1, design system.** Build every primitive in section 12 and assemble a private `/_kitchen-sink` route showing all of them in every state. Verify contrast, focus, keyboard operation, and the radius ceiling. Exit condition: the kitchen sink is complete and the route is excluded from the sitemap and set to `noindex`.

**Phase 2, content layer.** Write the `zod` schemas, the loaders, the MDX pipeline, `scoring.ts`, and `content:check`. Seed two platform files, one blog post, and one author with real content. Exit condition: `computeScore` is unit tested, and a deliberately broken frontmatter file fails the build with a readable message.

**Phase 3, layout and home.** Header, footer, navigation, mobile menu, and the eleven home sections. Exit condition: the home page passes the budgets in 14.6 and reads like a publication rather than a landing page.

**Phase 4, review template.** The full review page including the verdict card, rubric bars, spec table, price math, FAQ, changelog, and the disclosure and affiliate layer. Exit condition: the Audiobooks.com review is complete, at 1,800 words or more, with every fact traced to `content/source/`.

**Phase 5, comparison and alternatives.** The matrix, the derived tables, and both templates. Exit condition: changing one price in one platform file visibly updates the home page, the review, three comparisons, and one alternatives page, with no other edits.

**Phase 6, blog and publication pages.** The editorial template, the table of contents, and all seven publication pages including the working contact form.

**Phase 7, SEO and structured data.** Metadata builders, OG image generation, all JSON-LD types, sitemap, robots, RSS, and the internal linking audit from 14.4. Exit condition: every structured data type validates and the internal link rules hold on every page.

**Phase 8, content fill and launch.** Produce the full launch manifest in section 23, run the checklist in section 21, then the pre application checklist in 15.4.

---

## 21. DEFINITION OF DONE

The build is done when every line below is true. Verify by inspection, not by assumption.

**Design**
* [ ] Zero gradients in the codebase. Grep for `gradient` returns nothing.
* [ ] Zero `border-radius` above 6px on any interactive element. Grep for `9999px` and `rounded-full` returns only the avatar and spinner.
* [ ] Zero emoji in `src/` and `content/`.
* [ ] Zero icons with a background container.
* [ ] Every colour resolves to a token. No hex literal outside `tokens.css`.
* [ ] Only Google Sans and Inter Tight load. Verified in the network panel.
* [ ] Lime covers less than 12 percent of any viewport, in every template.

**Copy**
* [ ] Zero em dashes and en dashes in prose, metadata, and alt text.
* [ ] Zero exclamation marks.
* [ ] Zero banned words from 13.3.
* [ ] Zero Lorem ipsum and zero `TODO` strings in rendered output.
* [ ] Every page has a unique title and a unique description.

**Facts**
* [ ] Every published number traces to `content/source/` or to a recorded first hand observation.
* [ ] Every platform record has a `lastVerified` date shown in the UI.
* [ ] Every unverified field renders `Not verified` rather than a guess.
* [ ] Every price and catalogue figure has a footnote with a source link.

**Engineering**
* [ ] All nine CI checks in section 19 pass.
* [ ] All budgets in 14.6 met on a throttled mobile run.
* [ ] Zero axe violations at serious or critical severity on every template.
* [ ] Every content route statically generated.
* [ ] No console errors or warnings in production.

**Commercial**
* [ ] The three disclosure layers in 15.2 are present on every page carrying an affiliate link.
* [ ] Every outbound partner link routes through `AffiliateLink` and `/go/[slug]`.
* [ ] The pre application checklist in 15.4 is fully ticked.

---

## 22. THE BANNED LIST, CONSOLIDATED

Pin this above the desk. If any of it appears, the work is not finished.

**Visual.** Gradients of any kind. Pill shapes. Glassmorphism. Backdrop blur cards. Coloured or glowing shadows. Neon. Dark mode with neon accents. Purple, indigo, violet, teal, or orange accents. Icons inside circles or tinted squares. Two tone or filled icons. 3D renders. Tilted dashboard mockups. Orbiting UI fragments. Floating cards with no purpose. Stock photography of people at laptops. Animated background blobs. Marquee text. Auto playing carousels. Parallax. Scroll hijacking. Decorative number counters. Confetti.

**Iconography.** Sparkle, star burst, zap, lightning, rocket, fire, magic wand, brain, robot, trophy, crown, gem, target with an arrow, and every emoji.

**Copy.** Every word in 13.3. Em dashes and en dashes. Exclamation marks. Rhetorical opening questions. Title Case headings. ALL CAPS body copy. Lorem ipsum. Unattributed statistics. Superlatives without arithmetic.

**Commercial.** Countdown timers. Fake scarcity. Fabricated testimonials. Fabricated press logos. Fabricated user counts. Cloaked links. Coupon spam. Popups. Exit intent modals. Display ad networks. Any mention of sites offering pirated audiobooks.

**Engineering.** Component library preset themes. Runtime CSS in JS. jQuery. Bootstrap. AOS. Swiper. Lottie. Client side fetching for content. Hard coded hex values. `any` in TypeScript. `dangerouslySetInnerHTML` outside the sanitised MDX pipeline. `outline: none` without a replacement.

---

## 23. LAUNCH CONTENT MANIFEST

Twenty six pieces of content at launch. Every one original, every one written to the standard in section 13.

**Reviews, 6, at 1,800 to 2,600 words each.**
1. Audiobooks.com, the flagship, target 2,600 words.
2. Audible.
3. Libro.fm.
4. Spotify audiobooks.
5. Everand.
6. Kobo audiobooks.

**Comparisons, 6, at 1,400 to 2,000 words each.**
1. Audiobooks.com against Audible.
2. Audiobooks.com against Libro.fm.
3. Audiobooks.com against Everand.
4. Audible against Spotify audiobooks.
5. Libro.fm against Audible.
6. Everand against Kobo.

**Alternatives, 4, at 1,600 to 2,200 words each.**
1. The best Audible alternatives.
2. The best Audiobooks.com alternatives.
3. The best Everand alternatives.
4. The best free and library backed audiobook apps.

**Blog, 10, at 1,200 to 1,800 words each.**
1. How audiobook credits actually work, and what they cost per hour.
2. Is an audiobook subscription worth it in 2026.
3. What happens to your audiobooks when you cancel a subscription.
4. How to listen to audiobooks free with a US library card.
5. Audiobook prices compared, cost per finished book across every major service.
6. Audiobook ownership and DRM, what you actually buy.
7. How we judge narration quality, and why it matters more than catalogue size.
8. The best audiobook apps for offline listening and for the car.
9. Listening speed, comprehension, and how to find your pace.
10. How Harlowe scores audiobook platforms, the rubric explained.

Each blog post links to at least two reviews and one comparison. Each review links to at least three comparisons, one alternatives page, and two posts. Nothing is orphaned.

---

## 24. OPEN ITEMS FOR THE OPERATOR

Create `OPEN_ITEMS.md` in the repository containing these, and do not fabricate answers to any of them.

1. **Audiobooks.com source content.** The factual material referenced in the original brief was not attached. Place it at `content/source/audiobooks-com.md` before Phase 4. Until it exists, the Audiobooks.com record stays `null` across pricing, catalogue, and policy fields, and the build prints the warning from 16.3.6.
2. **Google Sans licence files.** Supply woff2 files for Google Sans Regular, Medium, and Bold at `src/assets/fonts/`, together with the licence permitting web use. Without them the build falls back to Outfit and prints a warning.
3. **Legal entity.** Registered business name, state of formation, and US postal address for the contact page, privacy notice, and terms.
4. **Editorial team.** Real names, roles, bios, headshots, and profile links for at least two people. Synthetic authors are not an option, per 3.6.24.
5. **Domain and branded email.** Both required before the affiliate application.
6. **Affiliate network and tracking URLs.** Fill `config/affiliates.ts` after approval. The site ships and functions with `active: false`.
7. **Brand confirmation.** Confirm Harlowe, or select one of the four alternates in 2.2. One file changes either way.
8. **Analytics account.** Plausible or Vercel Analytics, plus Search Console and Bing Webmaster verification.
9. **Platform marks.** Confirm which platform wordmarks may be displayed in the coverage strip and in comparison tables under nominative fair use, and supply approved SVGs where a partner provides a press kit.

---

## FINAL INSTRUCTION

Build the whole thing. Do not ask for permission between phases. Do not produce a demo, a partial page, or a mockup. When you are uncertain about a fact, mark it `Not verified` and continue. When you are uncertain about a design decision, choose the more restrained option.

The bar is simple. A senior engineer should be able to open this repository and find nothing to be embarrassed about, and an affiliate manager should be able to open the site and never once wonder whether a person made it.
