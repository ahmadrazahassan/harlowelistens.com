# HARLOWE · Image Generation Prompts

> Companion to `PROMPT.md`. Every visual asset the site needs, with a production ready generation prompt, a negative prompt, output specs, and placement. Works with Midjourney, Flux, Imagen, Ideogram, or any model that accepts natural language.

---

## 0. HOW TO USE THIS FILE

1. Read section 1 and section 2 before generating anything. The style block in section 2 is prepended to every prompt in the file. It is what makes twenty six separate images look like one publication instead of a folder of downloads.
2. Generate in the order the sections appear. The logo first, because its lime and its ink set the reference for everything after it.
3. Every prompt carries an **ID**, a **placement**, and an **aspect ratio**. Save the file under the exact filename given so the code can reference it without renaming.
4. Section 9 lists the assets that must never be generated. Read it before you decide a shortcut is fine.
5. After generating, run the consistency pass in section 11. It takes ten minutes and it is the difference between a set and a pile.

---

## 1. NON NEGOTIABLES FOR IMAGERY

These mirror section 3 of `PROMPT.md` and apply to every asset without exception.

* Background is `#F1F1F1`. Flat. No gradient sweep, no vignette, no falloff, no paper texture beyond a faint natural grain.
* Exactly one accent colour exists in this world: lime `#B0DF3B`. Everything else is warm neutral grey, matte black `#14150F`, or off white.
* Never more than **one** lime object per image. In most images there is none, and the accent comes from the interface around it.
* No gradients anywhere, including inside objects, in shadows, and in reflections.
* No glow, no neon, no bloom, no lens flare, no light leaks, no chromatic aberration.
* No text rendered by the image model. Not on packaging, not on screens, not on spines, not as a watermark. Text is set in code or in a vector tool, in Google Sans or Inter Tight.
* No third party logos, brand names, or recognisable product designs.
* No emoji, no sparkles, no star bursts, no lightning, no rockets, no abstract AI orbs.
* No people unless a prompt explicitly calls for a hand, and no faces at all.
* No stock photography language, no smiling office workers, no laptops in coffee shops.
* Objects sit on the seamless ground. No wood, no marble, no concrete, no linen, no desk scenes.

---

## 2. THE GLOBAL STYLE BLOCK

Prepend the matching block to every prompt in this file. Two tracks only.

### STYLE A · Editorial still life photography

Used for the hero band, blog heroes, and the about page.

> Editorial still life photograph in the manner of a high end consumer publication. Background is a seamless flat matte paper sweep in light warm grey `#F1F1F1`, completely even, no gradient, no vignette, no visible horizon line. Lighting is one large diffused overhead softbox from the upper left plus a white bounce card at the right, flat and even, producing a single soft contact shadow falling to the lower right at roughly 15 percent opacity with a clean edge. The entire palette is desaturated warm neutral grey, matte charcoal, and off white. Shot on a medium format digital camera with an 80mm lens at f/9, deep focus front to back, crisp micro texture, no bokeh, no shallow depth of field. Calm, restrained, expensive, quietly confident. Product photography discipline applied to editorial subject matter.

### STYLE B · Flat vector line diagram

Used for methodology diagrams, empty states, and section illustrations.

> Flat two dimensional vector line diagram, no perspective, no shading, no fill except where stated. Every stroke is a uniform 1.25 unit weight, round joins, butt caps, in ink `#14150F`. Background is solid flat `#F1F1F1`. Constructed only from circles, straight lines, arcs, and rectangles arranged on a strict geometric grid. Swiss editorial diagram language, technical manual clarity, generous negative space, centred with a 12 percent margin on all sides. No gradient, no shadow, no texture, no depth, no isometric projection, no 3D.

### THE GLOBAL NEGATIVE PROMPT

Append to every prompt. Adapt the syntax to your model.

> no gradient, no vignette, no colour grading, no neon, no glow, no bloom, no lens flare, no light leak, no bokeh, no shallow depth of field, no reflections on the background, no watermark, no signature, no text, no lettering, no numbers, no typography, no logos, no brand names, no packaging labels, no people, no faces, no hands unless specified, no emoji, no sparkles, no stars, no lightning bolts, no rockets, no abstract glowing orbs, no 3D render, no CGI plastic sheen, no clay render, no isometric illustration, no stock photo styling, no cluttered props, no wood surface, no marble surface, no concrete surface, no fabric backdrop, no dark moody lighting, no HDR, no oversaturation, no purple, no violet, no indigo, no blue, no cyan, no teal, no orange, no red, no pink, no gold, no rainbow, no dual tone lighting, no split lighting, no gel lighting

---

## 3. THE LOGO

### 3.1 Read this before generating

Do not generate the wordmark. Image models cannot set type reliably, and a wordmark with a malformed letter is the single most obvious tell that a brand was machine made. **The word HARLOWE is set in Google Sans Medium in a vector tool, converted to outlines, and never generated.**

Generate the **mark** only. Then assemble the lockup in Figma or Illustrator, at the geometry in 3.4.

### 3.2 `L-01` · Primary mark

**Placement:** header, favicon, app icon, OG images, footer
**Ratio:** 1:1
**File:** `public/brand/harlowe-mark.svg`

> A minimal geometric logo mark. A single solid square in matte near black `#14150F` with a 4 unit corner radius on a 96 unit square canvas. Inside the square, the letter H is knocked out as pure negative space in `#F1F1F1`, constructed from two vertical stems of equal width and a single horizontal crossbar. The crossbar is 1.6 times the thickness of the stems and sits below the optical centre at 58 percent of the height, so the negative space reads simultaneously as a monogram and as a level meter. Stems are 14 units wide, the internal margin is 20 units on all sides, all corners inside the counter are perfectly square. Absolutely flat, one solid colour, no gradient, no bevel, no emboss, no inner shadow, no outer ring, no border, no highlight. Precise vector geometry, mathematically exact, Swiss corporate identity discipline, the kind of mark that still reads at 16 pixels.

**Negative:** global negative, plus `no serif, no script, no calligraphy, no shield, no laurel, no crown, no wings, no sound wave decoration, no headphone silhouette, no book icon, no play button, no circle container, no outline version, no drop shadow, no 3D extrusion, no mockup, no presentation background, no multiple variants in one image`

### 3.3 `L-02` · Accent mark, favicon and app icon only

**Ratio:** 1:1 · **File:** `public/brand/harlowe-mark-accent.svg`

> Identical to L-01 in every dimension, with one change. The horizontal crossbar of the knocked out H is filled solid lime green `#B0DF3B` rather than left as negative space. The two vertical stems remain `#F1F1F1` negative space. Everything else is unchanged. Flat, two colours plus the ink square, no gradient, no glow.

### 3.4 Lockup geometry, built in vector, not generated

Give this to whoever assembles the file.

```
Mark:            96 × 96, radius 4
Cap height ref:  set HARLOWE cap height equal to 56 units
Gap:             mark right edge to H left stem = 28 units
Wordmark:        HARLOWE, Google Sans Medium, uppercase, tracking -0.005em, ink #14150F
Registered:      ® in Inter Tight Regular at 38% of wordmark cap height,
                 baseline raised to align its top with the wordmark cap line,
                 colour ink-500 #64685C, 6 units after the final E
Clear space:     1 cap height on all four sides
Min lockup:      96px wide      Min mark alone: 16px
```

**Variants to export:**

| File | Contents |
|---|---|
| `harlowe-lockup.svg` | Mark plus wordmark plus ®, horizontal, ink on transparent |
| `harlowe-lockup-inverse.svg` | Same, `#F1F1F1` on transparent, for the dark band |
| `harlowe-mark.svg` | Mark only |
| `harlowe-mark-accent.svg` | Mark with the lime crossbar |
| `harlowe-stacked.svg` | Mark above, wordmark below, for square placements |
| `favicon.ico` | 16, 32, 48 from the accent mark |
| `icon.svg` | Accent mark |
| `apple-icon.png` | 180 × 180, accent mark on `#F1F1F1` with a 22 unit margin |
| `icon-512.png` | 512 × 512, same construction |

### 3.5 `L-03` · Alternate mark, only if Harlowe is rejected

**Ratio:** 1:1

> A minimal geometric logo mark for a publication. A solid square in matte near black `#14150F` with a 4 unit corner radius. Inside it, knocked out in `#F1F1F1`, three horizontal bars of unequal length stacked with equal gaps, the top bar shortest, the middle bar longest, the bottom bar at two thirds length, all with square ends and identical thickness, left aligned to a common margin. The proportions read as both a level meter and an abstract letterform. Flat, one solid colour, no gradient, no bevel, no container ring, exact vector geometry, Swiss corporate identity discipline.

---

## 4. HERO BAND · Five image sequence

**Placement:** the full bleed band directly under the home hero headline, laid out as a horizontal sequence at increasing scale from the edges toward the centre, echoing reference 2 but monochrome.
**Ratio:** all 4:5 portrait · **Output:** 1200 × 1500 each
**Files:** `public/images/hero/hero-01.avif` through `hero-05.avif`

Generate all five in one session so the light matches. If your model supports a seed, lock it.

### `H-01` · Headphones, three quarter

> STYLE A. A single pair of matte charcoal over ear headphones resting on the seamless ground, viewed from a low three quarter angle, ear cups closed, headband arcing left to right, cable coiled once beside them in a single loose loop. The material is soft touch matte plastic and brushed dark aluminium with no branding of any kind on the cups or headband. Centred with generous space above. One soft contact shadow to the lower right.

### `H-02` · Phone, face down, single lime object

> STYLE A. A slim modern smartphone lying face down and flat on the seamless ground, screen hidden, body matte graphite with no camera branding and no visible logo. Resting across the lower left corner of the phone at a 30 degree angle is a single flat guitar pick sized rectangle in solid matte lime green `#B0DF3B`, the only colour in the frame. Shot from directly overhead, perfectly square to the camera. Precise, minimal, two objects only.

### `H-03` · Stacked paperbacks, spines blank

> STYLE A. Four paperback books stacked slightly offset, photographed from a low front angle so the page edges and blank spines face the camera. All covers and spines are completely unprinted, in warm off white, light grey, and one deep charcoal. Page edges show clean natural paper texture. No lettering anywhere. The stack sits slightly left of centre with open space to the right.

### `H-04` · Wired earbuds, coiled

> STYLE A. A pair of small matte black wired earbuds with a fabric wrapped cable, arranged from directly overhead into a single clean spiral with the two buds resting at the centre. The cable line is deliberate and unbroken, drawn like a diagram. Sharp across the whole frame, no crossing tangles, no knots.

### `H-05` · Cassette, historical note

> STYLE A. A single audio cassette tape lying flat, photographed from directly overhead, shell in translucent smoke grey with visible tape reels, labels completely blank with no printing or handwriting. Positioned slightly high in the frame with clear space beneath. Sharp, clinical, museum object lighting.

---

## 5. METHODOLOGY DIAGRAMS · Four line drawings

**Placement:** the `001` to `004` grid in the home page "How we test" section, and repeated on `/how-we-review`.
**Ratio:** 1:1 · **Output:** 400 × 400 SVG preferred, PNG acceptable
**Files:** `public/images/method/method-01.svg` through `method-04.svg`

These follow reference 3 exactly. If your vector skills are stronger than your prompting, draw them by hand. They are four shapes.

### `M-01` · Subscribe and pay

> STYLE B. Seven equal circles arranged in a single horizontal row with even gaps, each connected to the next by a short straight horizontal line meeting the circles tangentially. The fourth circle, dead centre, is filled solid lime green `#B0DF3B`. Every other circle is an unfilled outline. Perfectly aligned on a single baseline.

### `M-02` · Listen and log

> STYLE B. Three overlapping circles of equal diameter arranged in a triangular Venn formation. Only the small central region where all three overlap is filled solid lime green `#B0DF3B`. All circle edges remain visible through the overlaps as continuous outlines. Perfectly symmetrical about the vertical axis.

### `M-03` · Read the terms

> STYLE B. A parallelogram drawn in flat two dimensional outline, crossed by four evenly spaced parallel diagonal lines running corner to corner, the lines stopping precisely at the parallelogram edges. One thin rectangle of the same slant sits detached above the top edge with a small even gap, filled solid lime green `#B0DF3B`. Strictly flat, no perspective, no shading.

### `M-04` · Score and publish

> STYLE B. A node graph of six circles connected by seven straight lines, arranged asymmetrically but in visual balance, no line crossing another. Two circles at the far right are larger than the rest. The single largest circle is filled solid lime green `#B0DF3B`, every other circle is an unfilled outline. All connecting lines meet the circle edges tangentially, never overlapping into the counters.
---

## 6. BLOG HEROES · Ten images

**Placement:** the 16:9 hero on each launch post, and the 200 × 130 thumbnail in the reference 6 article rows.
**Ratio:** 16:9 · **Output:** 1920 × 1080, plus a 400 × 260 crop for thumbnails
**Files:** `public/images/blog/[post-slug].avif`

All use STYLE A. The subject is always a physical object photographed with the same light. No screens showing interfaces, no diagrams, no metaphor soup.

### `B-01` · How audiobook credits actually work

> STYLE A. Twelve identical blank circular metal tokens in brushed warm grey, no markings or engraving of any kind, arranged from directly overhead in a precise three by four grid with even spacing. One single token, second row third column, is matte lime green `#B0DF3B`. Every token perfectly aligned, each casting one small soft contact shadow. Clinical, ordered, quietly graphic.

### `B-02` · Is an audiobook subscription worth it in 2026

> STYLE A. A single long narrow paper receipt, completely blank with no printing whatsoever, curling naturally at the lower end, lying on the seamless ground and photographed from directly overhead. The paper is warm off white with a fine matte texture and one soft natural fold. Positioned diagonally from upper left to lower right with generous empty space either side.

### `B-03` · What happens to your audiobooks when you cancel

> STYLE A. An empty matte charcoal storage case, open, lying flat and photographed from directly overhead. The moulded interior is clearly shaped to hold a pair of headphones but is completely empty. The lid rests open at the left. No branding, no labels, no foam printing. Stark, still, slightly melancholy without being dramatic.

### `B-04` · How to listen to audiobooks free with a US library card

> STYLE A. A small wooden library card catalogue drawer pulled fully out of its cabinet and photographed from a low front three quarter angle. It is packed with blank index cards, all edges clean and aligned, none printed or handwritten. The drawer front and pull are matte charcoal metal with an empty label holder. The cabinet behind it falls away out of frame.

### `B-05` · Audiobook prices compared

> STYLE A. Nine identical blank paper price tags with reinforced eyelets and short cotton strings, all completely unprinted, arranged from directly overhead in three neat rows of three, strings laid straight and parallel pointing to the top of the frame. One tag in the centre is matte lime green `#B0DF3B`, the rest are warm off white. Precise, repetitive, graphic.

### `B-06` · Audiobook ownership and DRM

> STYLE A. A hardback book completely sealed in tight transparent shrink wrap, covers and spine entirely blank with no printing, photographed from a low front three quarter angle so the plastic catches one clean soft highlight along its top edge. The wrap is smooth and taut with a few natural creases at the corners. No sticker, no label, no tape.

### `B-07` · How we judge narration quality

> STYLE A. A single large diaphragm studio condenser microphone in matte charcoal with a fine metal grille, mounted in a suspension shock mount, photographed straight on at eye level and centred. All badges, model plates, and lettering are absent. The shock mount elastics are neutral grey. Behind it, nothing but the seamless ground.

### `B-08` · The best audiobook apps for offline listening and the car

> STYLE A. A close detail of a modern car dashboard air vent in matte charcoal with a slim magnetic phone mount attached, holding a smartphone face down so the screen is not visible. Everything is matte and unbranded. Shot straight on, tightly cropped, the background falling away to the seamless ground rather than a car interior. Flat even light, no window reflections.

### `B-09` · Listening speed, comprehension, and finding your pace

> STYLE A. A traditional mechanical metronome in matte charcoal, the pendulum arm frozen at roughly 30 degrees off vertical to the right, the sliding weight positioned two thirds of the way up. The scale on the pendulum is completely blank with no numbers or tick marks. Photographed straight on, centred, sharp throughout.

### `B-10` · How Harlowe scores audiobook platforms

> STYLE A. A precision engineering set laid out from directly overhead in a strict horizontal row on the seamless ground: a steel vernier caliper, a small set square, a pair of dividers, and a straight steel rule, all in brushed neutral steel with every printed scale, number, and marking absent. Evenly spaced, perfectly parallel, arranged like a museum plate. One dividers handle is matte lime green `#B0DF3B`.

---

## 7. EDITORIAL SUPPORTING IMAGERY

### `E-01` · About page, the test bench

**Placement:** `/about`, full width below the opening statement · **Ratio:** 21:9 · **Output:** 2400 × 1030
**File:** `public/images/about/test-bench.avif`

> STYLE A. Six pairs of over ear headphones in different silhouettes, all in matte charcoal, matte warm grey, and off white, lined up in a single precise horizontal row on the seamless ground and photographed from directly overhead. Each pair is oriented identically with the headband arc pointing to the top of the frame and the ear cups closed. Even spacing, perfect alignment, no branding on any pair. Reads as a working reference collection rather than a product shot.

### `E-02` · Comparison hub

**Placement:** `/compare` hero · **Ratio:** 16:9 · **Output:** 1920 × 1080
**File:** `public/images/compare/hub.avif`

> STYLE A. Two identical pairs of matte charcoal over ear headphones placed on the seamless ground in perfect mirror symmetry about the vertical centre line, separated by a narrow empty gap of exactly the same width as one ear cup. Photographed from directly overhead, both pairs identically oriented and lit. Balanced, deliberate, evenly weighted so neither side dominates.

### `E-03` · Alternatives hub

**Placement:** `/alternatives` hero · **Ratio:** 16:9 · **Output:** 1920 × 1080
**File:** `public/images/alternatives/hub.avif`

> STYLE A. Seven pairs of small wired earbuds fanned out in a precise radial arc on the seamless ground, cables trailing outward like the spokes of a half wheel, photographed from directly overhead. Six are matte charcoal, one is matte lime green `#B0DF3B` and sits third from the left. Cables laid in clean unbroken curves with no tangles or crossings.

### `E-04` · 404 and empty states

**Placement:** `not-found.tsx`, empty search results · **Ratio:** 1:1 · **Output:** 600 × 600 SVG
**File:** `public/images/system/not-found.svg`

> STYLE B. Twelve equal circles arranged in a precise three by four grid, all unfilled outlines, except that one position in the second row is empty with no circle drawn at all. Nothing marks the gap, the absence is the subject. Perfectly even spacing, mathematically exact alignment.

### `E-05` · Newsletter band

**No image.** The newsletter block is type, one input, and one button. Adding art to it would be decoration for its own sake. Leave it empty.

### `E-06` · Contact page

**No image.** The contact page is the reference 5 layout: an oversized statement, a hairline rule, and right aligned metadata. It carries itself.

---

## 8. SYSTEM ASSETS

### `S-01` · Paper grain tile

**File:** `public/images/system/grain.png` · **Output:** 512 × 512 seamless tile

> An extremely subtle seamless paper grain texture, monochrome, very low contrast, fine and even, resembling the surface of uncoated matte cardstock viewed at close range. Nothing but grain. No fibres, no scratches, no folds, no stains, no vignette, no directional light, no visible pattern repeat.

**Application rule:** apply at 3 percent opacity maximum, only on `surface-raised` panels, and only if it survives a side by side comparison at 100 percent zoom. If you cannot tell it is there, it is doing its job. If you can, remove it.

### `S-02` · Image fallback

Not generated. When an image is missing, render a `surface-sunken` block at the correct aspect ratio with a hairline border and a centred `caption` label. Never ship a broken image icon, and never fill the space with a generated placeholder.

### `S-03` · Author avatar fallback

Not generated, and never a synthetic face. When a real headshot is unavailable, render the author initials in Google Sans Medium, `ink-900` on `surface-sunken`, in the circular avatar frame. See section 9.

### `S-04` · Platform marks

Not generated. Use each merchant's own SVG from their press or brand page, monochrome in `ink-400` for the coverage strip and full ink in comparison tables. Never draw an approximation of a third party logo, and never generate one. If a mark is unavailable, set the platform name in Inter Tight Medium instead.

---

## 9. NEVER GENERATE THESE

This list exists because each item is a real way to fail an affiliate review or mislead a reader.

1. **Screenshots of any third party product.** Capture the real app on a real device, or omit the image. A generated interface is a fabricated claim about how a product looks and works.
2. **Photographs of the editorial team.** A synthetic person on an About page is the fastest way to lose an affiliate application and the trust of anyone who reverse image searches. Use real headshots or the initials fallback in `S-03`.
3. **Any third party logo, wordmark, or app icon.**
4. **Press badges, award seals, rating certifications, or "as seen on" marks.**
5. **Book covers, author photographs, or narrator portraits.** These are copyrighted and licensed. Link to the merchant listing instead.
6. **Charts, tables, score bars, or any image containing data.** All of it is rendered in code from the content layer so it is accurate, selectable, accessible, and updates itself.
7. **Open Graph images.** Generated in code with `next/og` so the title on the card always matches the title on the page. See section 12.
8. **Any image containing readable text.** Type belongs in the DOM.

---

## 10. OUTPUT AND DELIVERY SPEC

### Formats

| Use | Format | Notes |
|---|---|---|
| Photography | AVIF primary, WebP fallback | Quality 60 to 70 AVIF, 78 WebP |
| Diagrams and marks | SVG | Optimised with SVGO, `currentColor` where the icon must inherit |
| Raster icons | Never | Every icon is SVG |
| Textures | PNG | 8 bit, tiny, tiled in CSS |

### Sizes to export per photograph

`400w`, `800w`, `1200w`, `1920w`. Feed them to `next/image` with an accurate `sizes` attribute. Never ship a 1920 wide file into a 400 wide slot.

### Naming

`[section]-[subject]-[variant].[ext]`, lowercase, hyphen separated. Examples: `hero-headphones-01.avif`, `blog-credits-tokens.avif`, `method-04.svg`. Hyphens in filenames are correct and are not affected by the prose rule in `PROMPT.md`.

### Alt text

Written by a person, not by the image model. Describe what is in the frame and why it is there. Never repeat the heading above it. Never start with "image of". Decorative images take `alt=""` and nothing else. Example shape for `B-01`: twelve blank metal tokens in a grid with one lime token, standing in for a month of subscription credits.

### Weight budget

No single image exceeds 180KB at 1920 wide after AVIF encoding. The blog hero plus thumbnail set for one post stays under 260KB total. A review page ships under 900KB in full, per section 14.6 of `PROMPT.md`.

---

## 11. THE CONSISTENCY PASS

Run this once the full set is generated. Ten minutes here is what separates a set from a pile.

1. **Contact sheet.** Place every photograph in one grid at equal size. Anything that jumps out on brightness, warmth, or contrast gets regenerated or corrected. Do not fix it in isolation, fix it against the sheet.
2. **Background match.** Sample the background of every image with a colour picker. Every one must land within two points of `#F1F1F1` in all three channels. Correct with a levels adjustment on the background only, never with a global curve that shifts the subject.
3. **Shadow direction.** Every contact shadow falls to the lower right. Any image lit from the other side gets mirrored or regenerated.
4. **Desaturation.** Pull every image to zero saturation, then reintroduce only the lime object by masking. This guarantees there is no stray colour cast hiding in a highlight.
5. **Lime audit.** Sample every lime object. All of them must read `#B0DF3B` after correction. Count them: no image contains more than one.
6. **Text sweep.** Zoom to 200 percent and check every surface for hallucinated lettering, especially spines, labels, dials, and grilles. Remove anything found.
7. **Anatomy sweep.** Count cables, count buttons, count grid positions. Generative models miscount. `B-01` has twelve tokens. `B-05` has nine tags. `E-01` has six pairs.
8. **Sixteen pixel test.** Shrink the logo mark to 16 pixels. If the counter of the H closes up, thin the stems and re export.
9. **Dark band test.** Place the inverse lockup on `#14150F` and confirm the mark still reads.
10. **Final encode.** Only after all nine pass. Re encoding is cheap, regenerating after publication is not.

---

## 12. OPEN GRAPH IMAGES, FOR THE RECORD

These are code, not prompts. Build them with `next/og` `ImageResponse` at 1200 × 630 so the text always matches the page.

**Layout, all three variants:** `#F1F1F1` ground, a 48px margin, the ink lockup top left at 180px wide, a 1px `#DCDDD6` hairline rule beneath it, the page title in Google Sans Medium at 64px `#14150F` with `-0.03em` tracking wrapping to a maximum of three lines, and `Independent audiobook reviews.` in Inter Tight at 22px `#64685C` pinned bottom left.

**Default:** the layout above, nothing more.
**Review:** add a 140 × 140 square in `#B0DF3B` pinned to the bottom right holding the score numeral in Google Sans Medium at 72px `#14150F`, with `/ 10` beneath it at 20px.
**Comparison:** replace the score square with the two platform names in Inter Tight Medium at 28px, separated by a 1px `#C4C6BC` vertical rule 64px tall, pinned bottom right.

No gradient, no pattern, no photograph, no emoji, no third party logo.
