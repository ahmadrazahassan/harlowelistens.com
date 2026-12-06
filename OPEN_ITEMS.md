# Launch and affiliate checklist

Everything the code can do is done. What is left needs you: a domain, an inbox,
a price check, and true details about who publishes the site. Work top to
bottom; sections 1 to 5 block an application.

## Already handled in code

- **Domain is one setting.** `NEXT_PUBLIC_SITE_URL` drives canonical links,
  the sitemap, robots.txt, structured data, Open Graph, and every email address
  on the site (`editors@`, `corrections@`, `press@`, `privacy@` your domain).
- **Preview deploys stay out of Google.** On Vercel, only the production
  deployment is indexable.
- **Disclosure is honest from day one.** Every page says Harlowe Listens "may earn" a
  commission, which is true before and after approval.
- **Amazon's required sentence appears automatically** in the footer and on
  `/affiliate-disclosure` once a program with an Amazon network is switched on.
- **Affiliate links send your domain as the referrer** (not the page), so
  networks can see clicks come from the site they approved.
- **No ® next to the logo.** It is only allowed on a USPTO registered mark.
- **Privacy notice matches reality.** It says no analytics run until you turn
  Plausible on, then describes it.
- **Production build passes and all 41 pages crawl with no broken links.**

---

## 1. Domain and hosting

1. Buy the domain. If its name is not Harlowe Listens, say so before you launch and
   the brand can be renamed in one file, `src/config/brand.ts`.
2. Deploy to Vercel (free tier is fine). Either connect a GitHub repository,
   or from this folder run `npx vercel` and follow the prompts.
3. In Vercel: Project Settings > Domains > add your domain, then add the DNS
   records Vercel shows you at your registrar.
4. In Vercel: Project Settings > Environment Variables > add
   `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com` (no trailing slash) for
   Production, then redeploy.
5. Open `https://yourdomain.com/sitemap.xml` and check every URL uses your
   domain.

## 2. Email on the domain

The site lists four addresses on your domain. Each must reach you.

1. Set up forwarding for `editors@`, `corrections@`, `press@`, and
   `privacy@` (a catch all forward is simplest). Cloudflare Email Routing is
   free if your DNS is on Cloudflare; most registrars also offer forwarding.
2. Send a test message to each and confirm it arrives.
3. Contact form: create a Resend account, verify your domain there (it gives
   you DNS records), then set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (your real
   inbox), and `CONTACT_FROM_EMAIL` (for example `website@yourdomain.com`) in
   Vercel. Submit the form on `/contact` and confirm it arrives.

## 3. Verify every price and policy

Affiliate reviewers check prices. Every figure on the site currently shows
"Not verified", which is honest but reads as unfinished.

1. Open the worksheet for each service in `content/source/` (for example
   `content/source/audible.md`). Each lists every figure the site shows and the
   merchant pages to confirm it on.
2. Check from a US connection or US VPN location; several merchants show
   local prices to other countries.
3. Correct the matching file in `content/platforms/`, set `lastVerified` to
   the date, and run `npm run content:check`.

Known discrepancy: Audiobooks.com's own affiliate page says 700,000
audiobooks; the site says 500,000. Start there.

## 4. Make sure every claim about you is true

Affiliate networks check identity against tax and payout details, and the FTC
treats these as factual claims. Each one below is on the site now.

- **Publisher name:** "Harlowe Listens" (footer, legal pages, structured data).
  Use a business you have registered, or your own name, in
  `src/config/brand.ts` (`legalName`).
- **Address:** New York, NY, with no street. Add your real street and postal
  code in `src/config/brand.ts`, or change the city if you are not in New
  York. Most applications ask for a full postal address.
- **Author location:** the bio in `content/authors/ahmad-raza-hassan.md` and
  the About page say the writer is based in New York.
- **Testing claims:** the home page, `/how-we-review`, and
  `/affiliate-disclosure` say every membership was bought at full price on
  your own cards and listened to for weeks. If that has not happened yet,
  either do it before applying or have the wording changed to describe what
  you actually did.

## 5. Search engines

1. Add the site in Google Search Console and Bing Webmaster Tools. Choose
   the HTML tag method, copy the `content` value, and set
   `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` in Vercel.
   Redeploy, then press Verify.
2. Submit `https://yourdomain.com/sitemap.xml` in both.
3. Optional: set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` after creating a Plausible
   site. You get page views plus an "Affiliate click" event per merchant and
   placement, which shows which buttons earn.

A few weeks of indexed pages and some traffic make most applications easier.

---

## Where to apply

Checked December 2026. Confirm terms inside each network before relying on
the numbers.

| Service | Program | How to join | Notes |
|---|---|---|---|
| Audiobooks.com | In house, on Post Affiliate Pro | Sign up linked from [audiobooks.com/affiliateprogram](https://www.audiobooks.com/affiliateprogram) | Pays per signup; rate depends on traffic quality. Your commercial priority. |
| Libro.fm | Awin | Join [Awin](https://www.awin.com) first, then apply to Libro.fm (US) | 10% on audiobooks and credit bundles, 30% one time on new memberships, 30 day cookie. Awin may take a refundable $1 to verify your bank. |
| Audible | Amazon Associates (US) | [affiliate-program.amazon.com](https://affiliate-program.amazon.com), see [audible.com/affiliates](https://www.audible.com/affiliates) | $5 per free trial and $10 per paid membership as listed. Amazon closes accounts without 3 qualifying sales within 180 days, so apply once traffic is coming in. |
| Kobo | Rakuten Advertising | Register your site with Rakuten Advertising, then apply to the Kobo US program | Terms are shown inside Rakuten. |
| Everand | Impact | Search for Everand inside Impact | One directory lists it as closed; check in Impact. |
| Spotify | None found for Premium signups | | Links stay plain. |
| Libby | None, by design | | Free library app; stays on the list because it earns its rank. |

Suggested order: Audiobooks.com and Libro.fm first, Amazon Associates once
the site has steady visitors, then Kobo and Everand.

## When a program approves you

Open `src/config/affiliates.ts` and, for that merchant, fill in `url` (the
tracking link the network gives you) and `network` (for example
`Amazon Associates`, `Awin`, `Rakuten Advertising`), then set `active: true`
and redeploy. Nothing else changes: `/affiliate-disclosure` lists the program
automatically, and an Amazon network adds Amazon's required sentence.

---

## Nice to have

- **Google Sans licence files.** `src/app/fonts.ts` falls back to Outfit.
  Supply `GoogleSans-Regular.woff2`, `-Medium.woff2`, and `-Bold.woff2` in
  `src/assets/fonts/` and follow the comment in that file. Never load Google
  Sans from a CDN mirror.
- **A headshot.** Set `avatar` in `content/authors/ahmad-raza-hassan.md` with a
  real photo. It makes the masthead verifiable.
- **Social profiles.** Once you create a LinkedIn page, set
  `brand.social.linkedin` in `src/config/brand.ts`; the footer link and
  structured data appear on their own.
- **Press images.** Libro.fm, Everand, Kobo, and Audiobooks.com supply images
  only on request. See the Press kit images section of the README.

## Deliberate decisions worth knowing about

**Libby ranks third and earns nothing.** A review site that never recommends
the free option is not credible, and it is the clearest evidence that scores
are computed rather than sold.

**Audiobooks.com ranks second, not first.** Audible wins 8.4 to 8.3 on the
rubric. Giving the commercial priority an unearned first place is obvious to
anyone reviewing an application.

**No cookie banner.** The site sets no advertising or analytics cookies of its
own, and Plausible is cookieless. Adding any tracking script that sets cookies
would change that and the privacy notice.

**TypeScript is pinned to 5.x.** Revisit once the Next.js toolchain catches up
with TypeScript 7.
