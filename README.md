# Harlowe Listens

Independent reviews of every audiobook platform worth paying for.

A US editorial publication covering audiobook services: reviews, head to head
comparisons, alternatives guides, and analysis. Built to the specification in
[`PROMPT.md`](./PROMPT.md), with imagery from [`IMAGE_PROMPTS.md`](./IMAGE_PROMPTS.md).

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. No database, no CMS, no environment variables
required to run. Copy `.env.example` to `.env.local` when you want the contact
form to deliver.

## Versions

Resolved at install time, as required by `PROMPT.md` section 6.

| Package | Version |
|---|---|
| next | 16.3.4 |
| react / react-dom | 19.2.8 |
| tailwindcss | 4.3.3 |
| typescript | 5.9.3 |
| zod | 4.5.4 |
| next-mdx-remote | 6.0.0 |
| fuse.js | 7.5.0 |
| Node | 24.x (engines: >=20.9) |

TypeScript is pinned to 5.x rather than the newer 7.x line. TypeScript 7 is
stable but its toolchain integration is very new, and build reliability wins
over version recency here. See `OPEN_ITEMS.md`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build, statically generates every content route |
| `npm run typecheck` | `tsc --noEmit`, strict |
| `npm run lint` | ESLint |
| `npm run content:check` | Validates every content file, checks referential integrity and internal linking, reports the facts protocol status |
| `npm run house:check` | Enforces the six house rules below |
| `npm run verify:report` | Lists platforms whose figures are past their reverification cadence |
| `npm run crawl` | Follows every internal link from the sitemap and fails on any non 200 |
| `npm run images` | Encodes `output/imagegen/originals` into AVIF and WebP at the sizes the site serves |
| `npm run check` | typecheck, lint, content:check, house:check together |

## The house rules, enforced in code

`scripts/house-rules.ts` fails the build on any of:

1. An em dash or en dash in prose
2. An emoji anywhere in `content/` or `src/`
3. A pill radius (`border-radius: 9999px` or `rounded-full`)
4. A hex colour literal outside `src/styles/tokens.css`
5. An exclamation mark in content
6. Any of 25 banned words and constructions

Documented exceptions carry an inline `house-allow:` marker naming the reason.
There are currently four, all reviewed: two author avatars, one viewport
`themeColor` that must be a literal, and the OG renderer which cannot read CSS
custom properties.

## Architecture

### Content is the database

Everything lives in `content/` as MDX with typed frontmatter, validated by Zod
at build time. A schema failure fails the build with a readable message naming
the file and the field.

```
content/
  source/        raw facts from merchants, never rendered, the audit trail
  platforms/     one record per service, the single source of truth
  comparisons/   editorial notes only, the tables are derived
  alternatives/
  blog/
  authors/
```

**Nothing is typed twice.** Comparison matrices, home page rankings,
alternatives tables, and every price on the site derive from the platform
records. Change one price in one file and six pages update. This is the rule
that stops the site drifting out of agreement with itself.

### Scores are computed, not assigned

`src/lib/scoring.ts` exports one pure function. Seven criteria, weights summing
to 100, weighted mean rounded to one decimal. Nobody types an overall score, so
nobody can nudge one.

### Facts have three states

Verified, unverified, or changed. An unverified figure renders as `Not verified`
with an explanatory tooltip, never as a guess. `npm run content:check` reports
every field currently in that state. See `PROMPT.md` section 16.

### The affiliate layer

Every outbound partner link resolves through `src/config/affiliates.ts` and the
`/go/[slug]` redirect. Links carry `rel="sponsored nofollow noopener"`, open in
a new tab, and the redirect sends `X-Robots-Tag: noindex, nofollow` and
`Referrer-Policy: origin`, so the merchant sees which site sent the click but
not which page. There is deliberately no `noreferrer`: networks use the
referrer to confirm traffic comes from the approved site.

While `active: false` the link points straight at the merchant with no tracking,
so the site is honest and fully functional before any approval. At approval you
fill in two fields and flip one boolean. No layout changes.

Disclosure appears in three places on every page carrying an affiliate link:
inline above the first link, in the footer, and on `/affiliate-disclosure`.

### Client and server boundary

`src/lib/content/index.ts` touches `node:fs` and is server only.
`src/lib/content/types.ts` holds the types and pure helpers, and is what client
components import. Keep it that way or the fs module ends up in the browser
bundle and Turbopack will tell you about it.

## Design system

Tokens live in `src/styles/tokens.css`, the only file permitted a hex literal.
Tailwind v4 reads them through `@theme`.

- Page ground `#F1F1F1`. One accent, lime, `#B0DF3B`.
- No gradients. Anywhere. Depth comes from hairlines and flat surface steps.
- Maximum radius on an interactive element is 6px. No pills.
- Two faces: Google Sans for display, Inter Tight for everything else.
- Icons are stroke only, 24px grid, no background container, `currentColor`.

Verified contrast, do not regress: ink-900 on surface 16.4:1, ink-500 on surface
5.08:1, ink-900 on lime-400 11.9:1.

## Platform marks

The seven merchant logos are each company's own asset, downloaded from their
public site or press kit. Nothing is redrawn, approximated, or generated.
`output/logos-raw/` holds the originals and `marks.json` records every source
URL.

`npm run marks` normalises them into `public/brand/platforms/`:

- Background elements are removed rather than hidden. Libby ships on a burgundy
  tile and Libro.fm inside a padded box; both come out clean.
- Every viewBox is tightened to the real bounding box, measured with `getBBox`.
  Libro.fm was carrying forty percent vertical padding, which made it render
  visibly smaller than everything beside it.
- The two press kit PNGs are trimmed of transparent border and capped at 180px
  tall, which took Spotify from 38KB to 14KB.

**The site shows every logo in its owner's own colours.**
`src/config/platform-logos.ts` lists each full colour asset and is hand
maintained (the marks script does not touch it). Spotify uses the green full
logo from its press kit (`public/brand/platforms/spotify-green.png`).

Audiobooks.com and Libby publish their logos only in white, so those two always
sit on the ground each merchant uses itself: Audiobooks.com on its `#101010`
header colour, Libby on its own burgundy. Both are tokens in `tokens.css`
(`brand-audiobooks`, `brand-libby`). Nothing is recoloured.

- `LogoTile` centres a logo in a fixed size tile on its own ground. The home
  page price tiles, the ranked cards, the price table, and the review header
  all use it. Each logo carries an `optical` value so a compact mark and a long
  wordmark read at a similar weight side by side.
- `PlatformMark` renders an inline logo in colour by default. Pass `mono` for
  the original single colour CSS mask that inherits `currentColor`.

`/dev-marks` shows the colour tiles at three sizes for tuning `optical`, and
the mono masks in every context including against lime. Development only, 404
in production, disallowed in robots.

## Press kit images

Each review opens with `PlatformBanner`: the logo at full size on the
merchant's own ground, plus that merchant's press kit art where it publishes
any. `src/config/press-images.ts` records every image with its credit line and
source page; originals live in `output/press-kits/`.

As of December 2026 only Spotify (three audiobook illustrations) and Libby
(the mascot) publish usable press images. Libby's app screenshots were left
out because they show book covers. Audible's kit is logos only, Kobo's parent
company requires written consent, and Libro.fm, Everand, and Audiobooks.com
supply images only on request to their press teams. When one arrives, encode
it to WebP in `public/images/press/<slug>/` and add an entry to the config.

## Rankings, prices, and picks

- `RankedCard` is one platform on the rankings: logo and score, the case for
  it, and a price panel with every plan, the free trial, and the button. The
  home page and `/reviews` share it.
- `PriceTable` puts every plan on one table, one row per plan, with the cost
  of a book on credit plans. Everything is computed from the platform records.
- `src/config/picks.ts` holds each platform's one line award ("Best free
  option") and the listener it suits. Each restates what the review argues;
  change it when a review's conclusion changes.
- The score word ("Excellent", "Very good") is derived from the number in
  `scoreLabel`, never typed.

Trademarks belong to their owners and appear nominatively. See the logos and
trademarks section of `/editorial-policy`.

## Imagery

19 assets generated from `IMAGE_PROMPTS.md` live in `output/imagegen/originals`
as PNG. `npm run images` encodes them to AVIF and WebP at the serving sizes and
reports anything over the 180KB budget. Currently the largest is 59KB.

Open Graph cards are generated in code by `src/lib/og.tsx` rather than by an
image model, so the title on the card always matches the title on the page.

Product screenshots and author photographs are never generated. See
`IMAGE_PROMPTS.md` section 9.

## Content

49,100 words across 28 pieces, all bylined to Ahmad Raza Hassan and all written
for this site.

| Collection | Pieces | Rendered words per page |
|---|---|---|
| Reviews | 7 | 1,974 to 3,483 |
| Comparisons | 7 | 1,486 to 1,962 |
| Alternatives guides | 4 | 1,366 to 1,612 |
| Analysis and explainers | 10 | 1,304 to 1,760 |

## What is not done

See [`OPEN_ITEMS.md`](./OPEN_ITEMS.md), the launch and affiliate checklist. The
short version: attach the domain by setting `NEXT_PUBLIC_SITE_URL`, set up
email on it, fill in the price worksheets in `content/source/`, and make sure
the publisher name, address, and testing claims are true before applying.

## Licence

All rights reserved.
