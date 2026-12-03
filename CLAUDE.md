# CLAUDE.md — Empowered Muslimah (EMMA Foundation) Website

## Project Overview

**Organization:** EMMA Foundation — Empowered Muslim Association (Empowered Muslimah)
**Type:** Non-profit / charity
**Primary Goal:** Fundraising & donations
**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Payload CMS 3 (Postgres)

---

## Domains

- **Primary:** `empoweredmuslimah.org` (preferred) / `empoweredmuslimah.com`
- **Sniped (monitor):** `emmafoundation.com` / `emmafoundation.org` — check periodically in case they become available
- **Instagram:** [@emma.foundation](https://www.instagram.com/emma.foundation/)

---

## Audience

- **Primary:** Muslim women generally
- **Secondary (implicit):** Donors and supporters of Muslim women's causes
- Content should feel welcoming and relevant to Muslim women of all ages and backgrounds.

---

## Tone & Feel

**Peaceful and spiritual.** The site should feel calm, sincere, and grounded in faith — not loud or sales-driven. Think quiet confidence, warmth, and purpose. Avoid overly corporate or clinical language.

### Content Sensitivities
- **Modesty is key.** All imagery, illustrations, and visual assets must reflect Islamic values of modesty. Avoid images of women without hijab, revealing clothing, or anything that could be considered immodest.
- Use Islamic greetings and terminology naturally and correctly (e.g., *Assalamu Alaikum*, *InshaAllah*, *JazakAllahu Khairan*) where contextually appropriate — but don't force them.
- No Arabic language support required on the site at this time.

---

## Pages (MVP Scope)

1. **Home** — Hero, mission statement, donation CTA, brief org overview
2. **About / Mission** — Who we are, what EMMA stands for, our values
3. **Donate** — Donation form / call to action, impact messaging

---

## Branding

### Logo & Assets
- Canva project: https://www.canva.com/design/DAFu21kCKfs/YV7a32lpAdBS7LEgpM-CpQ/edit

### Color Palette

| Role         | Name         | Hex       |
|--------------|--------------|-----------|
| Primary      | Blush/Terra  | `#E09380` |
| Highlight    | Soft Sage    | `#EABFB7` |
| Dark         | Deep Brown   | `#6E4E41` |
| Contrast     | Muted Green  | `#7F9272` |

> **Note:** An orange/chocolate color was considered and rejected. Do not introduce orange tones.

### Typography

| Role         | Font              | Notes                          |
|--------------|-------------------|--------------------------------|
| Headings     | **Alike** (Regular) | Serif, elegant, used for H1–H3 |
| Subheadings  | **Source Sans Pro** | Clean sans-serif for H4–H5     |
| Body         | **Muli**          | Lightweight, readable body copy |

All three fonts are available via Google Fonts.

```html
<link href="https://fonts.googleapis.com/css2?family=Alike&family=Source+Sans+Pro:wght@300;400;600&family=Muli:wght@300;400;600&display=swap" rel="stylesheet">
```

---

## Design Inspiration

**Reference site:** [ilhamcollective.org](https://ilhamcollective.org/)

Key takeaways from Ilham Collective's design approach:
- Clean, uncluttered layouts with generous whitespace
- Warm, community-focused copywriting
- Simple nav with a prominent **Donate** CTA button in the header
- Section-based homepage (hero → mission → what we do → founder story)
- Testimonials section to build trust
- Newsletter signup in footer
- Footer includes quick links and social icons

Replicate this general structure and warmth — but use EMMA's own palette, fonts, and identity.

---

## Styling: Tailwind CSS v4

All styling uses Tailwind utility classes. There is no `tailwind.config.ts` — configuration is CSS-first via `@theme inline` in `app/globals.css`.

### Theme tokens (`app/globals.css`)

```css
@import "tailwindcss";

@theme inline {
  --color-primary:    #E09380;
  --color-highlight:  #EABFB7;
  --color-dark:       #6E4E41;
  --color-contrast:   #7F9272;
  --color-bg:         #FDFAF9;
  --color-text:       #4A3F3A;
  --color-text-light: #7A6E68;

  --font-heading:    var(--font-heading);    /* set on <html> by next/font */
  --font-subheading: var(--font-subheading);
  --font-body:       var(--font-body);
}
```

`@theme inline` is required so Tailwind emits `var(--font-*)` directly (avoids circular reference with Next.js font variables).

### Generated utility classes

| Token | Tailwind utilities |
|---|---|
| `--color-primary` | `bg-primary`, `text-primary`, `border-primary` |
| `--color-highlight` | `bg-highlight`, `text-highlight`, `border-highlight` |
| `--color-dark` | `bg-dark`, `text-dark`, `border-dark` |
| `--color-contrast` | `bg-contrast` |
| `--color-bg` | `bg-bg` |
| `--color-text` | `text-text` |
| `--color-text-light` | `text-text-light` |
| `--font-heading` | `font-heading` |
| `--font-subheading` | `font-subheading` |
| `--font-body` | `font-body` |

Opacity modifiers work normally: `bg-black/60`, `text-white/80`, `bg-highlight/70`, etc.

### PostCSS

`postcss.config.mjs` uses `@tailwindcss/postcss` (no `autoprefixer` needed — Tailwind v4 handles it).

### Fonts

Fonts are loaded via `next/font/google` in `app/(frontend)/layout.tsx` (Gilda Display `--font-display` for display headlines, Alike, Source_Sans_3, Mulish) and injected as CSS variables on `<html>`. Do **not** use a `<link>` tag for Google Fonts.

---

## Content Management: Payload CMS

All site copy, images and signups live in Payload. Admin UI at `/admin`.

- `payload.config.ts` — root config. Postgres via **`PAYLOAD_DATABASE_URL`** = Neon database `emma_payload` (separate from the legacy `neondb` that `DATABASE_URL` points at). Local dev, preview and production all share it, so dev-mode schema push is OFF (`push: false`): change schema with `npx payload migrate:create <name>`, commit the file in `migrations/`, and deploys apply it — `vercel.json` sets the build command to `npm run ci` (`payload migrate && next build`).
- Vercel env (Production + Preview for `payload-migration`): `PAYLOAD_SECRET`, `PAYLOAD_DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` (Blob store `emma-media`). Never run `npm run seed` against it — it overwrites the edited globals.
- `globals/HomePage.ts` — hero, "What We Do" statement, **programs** array (order in admin = order in nav/footer/home list). Each program has `slug` (→ `/programs/<slug>` and the Events filter; defaults to `anchor`), `registrationLabel` (program-page button → `/events?type=<slug>`) and up to two `collageImages` for the home collage. `imageSide`/`background`/`ctaLabel` and the email-signup tab are legacy (unused by the redesign, kept so the schema stays additive).
- `globals/SiteSettings.ts` — title/description, footer tagline (Donorbox embed/popup fields are legacy).
- `globals/Support.ts` (`support`) — `donateUrl`, `donateLead`, `ein` (footer, Donate page, FAQ `[EIN]` token), `volunteerUrl` (LaunchGood; empty = disabled "opening soon"), `volunteerLead`, `stayConnectedLead`, `instagramHandle`/`instagramUrl`, and `whatsappInviteUrl` — field-level read access is **logged-in only**, so it never appears in public REST/GraphQL. The site hands it out only via `POST /api/whatsapp` (Vercel BotID `checkBotId()`; client protection in `instrumentation-client.ts`). `lib/payload.ts` reads `support` with `overrideAccess: false` so pages can never render it.
- `globals/AboutPage.ts` (`about-page`) — eyebrow/heading/intro of `/about`. `globals/Faq.ts` (`faq`) — question + rich-text answer array.
- `collections/` — `users` (admin login), `media` (uploads; Vercel Blob in prod when `BLOB_READ_WRITE_TOKEN` is set, `./media` locally), `subscribers` (table `cms_subscribers`, so it never collides with the legacy `subscribers` table), `events` (public read; listed while `status = open` and the end/start date has not passed; `featured` shows large; empty `registerUrl` = "Registration opening soon"; missing image = grey "Photo" placeholder), `team-members` (public read; `group` board/team/volunteers, sorted by `order`; bio and photo optional).
- Every global and the `events`/`team-members` collections revalidate the whole site (`revalidatePath('/', 'layout')`, `lib/revalidate.ts`) on save/delete. Pages that list events also re-render hourly (`revalidate = 3600`) so past events drop off; `/events` is dynamic (`?type=` filter).
- Public signups still go through `app/(frontend)/api/subscribe/route.ts` (rate limit, honeypot, validation) → Local API. REST create/read on `subscribers` requires login. CSV export = import-export plugin in the admin list view (replaces the old `/api/admin/subscribers` + `ADMIN_API_KEY`).
- `app/(payload)/` is generated by Payload — don't hand-edit. After changing config: `npm run generate:types` and `npm run generate:importmap`.
- `npm run seed` — loads the original hardcoded copy + images from `public/assets/images` (idempotent, but OVERWRITES globals — never against the shared DB).
- `npm run seed:redesign` — creates the redesign content from `content/site-copy.md` (events, team, FAQ, about/support copy, empty program fields). Additive: only creates missing docs and fills empty fields. Already run against the shared DB on 2026-12-03.
- `npm run import:subscribers` — copies the legacy `subscribers` table (`LEGACY_DATABASE_URL`) into Payload; skips emails already present, keeps original signup dates.
- Logos and ornaments (`public/brand/*.svg`: horizontal logo in the header, reversed in the footer, `emma-sprig*.svg` ornaments) stay static, not CMS-managed.

### Routes (`app/(frontend)/`)

`/` · `/about` · `/programs/[slug]` · `/events` (`?type=retreats|seminars|adventures`) · `/events/[slug]` · `/faq` · `/volunteer` · `/stay-connected` · `/donate` (links out to `donateUrl`; the old Donorbox popup is gone) · `POST /api/subscribe` (kept) · `POST /api/whatsapp`. Design: "Through the Arch" v2.1 — component classes `emma-*` in `app/(frontend)/globals.css` are ported from the design system artifact; the arch window is used only in the hero, Support/Donate bands, program-page frame and About header, every other photo is a plain rounded `emma-photo`.

---

## Motion

Port of the Abu Oud motion system. **Source spec: `AbuOud/docs/motion.md`** (spec of record; read it before adding motion). Principles carried over unchanged: motion *settles*, never performs; reveal groups, never words; entrances 520–900 ms, input 90–220 ms, exits ≈0.6×; nothing bounces; transform/opacity only (paint-only colours on hover); no animation library.

**Files**
- `app/(frontend)/motion.css` — the ONE motion stylesheet: tokens (`--dur-*`, `--ease-*` incl. the `linear()` spring with `--ease-out` fallback, `--reveal-y`, `--settle-*`, `--stagger-step` 50 ms / `--stagger-max` 8, `--reveal-margin` −10 %), reduced-motion zeroing (only `--dur-fast`/`--dur-fade` kept), reveal pre/run/done states, openers, parallax, view transitions, anchor glide, and the component motion (buttons, links, menus, accordions, filters, hover zoom, spinner). `globals.css` holds no transitions or keyframes any more — use tokens, never literal ms/cubic-bezier.
- `lib/motion-head.ts` — `MOTION_HEAD`, the inline `<head>` script (layout.tsx) that sets the root classes before first paint, and `emOpen(i, type)` (opener props).
- `lib/motion.ts` — the runtime (≈7.7 KB minified / 3.6 KB gzip, includes the gentle settle). Exposed as `window.EmMotion` for the console. API: `scan`, `reveal`, `stagger`, `swap`, `enter`, `bump`, `collapse`, `delayed` (`later`), `reduced`, `enabled`, `report`.
- `app/(frontend)/template.tsx` — starts the runtime after hydration and wraps every page in React `<ViewTransition>` keyed by pathname (page transitions).

**Root classes** (head script): `em-motion` only when JS runs, no `?em_motion=0`, no reduced motion; `em-motion-rm` under reduced motion; `em-motion-debug`; `em-hdr` once per session (header entrance). Content is pre-hidden ONLY under `html.em-motion`; no JS / error / RM → everything visible. Failsafe: if the runtime has not started 5 s after the head script, `em-motion` is removed.

**Attributes** (`data-em-*`, the spec's `data-ao-*`): `data-em-reveal` = `fade-up` (default) | `fade` | `scale` | `clip` | `rule` | `settle` | `media` | `none`; `data-em-stagger` = `fade-up` | `fade` | `scale` | `deep` (direct children); `data-em-reveal-delay="150"`; `data-em-media` (lazy img inside also scale-settles); `data-em-parallax` = `soft` | `deep` (CSS view timeline; wrap a layer with its own animation in `.em-parallax-layer`); `data-em-loop`; `data-em-motion="off"` (footer); `data-em-msg="off"`, `data-em-img-skip`; `data-em-initial` on initially-open `<details>`; `data-em-list` (Events list, dims while filtering). **EMMA addition: `data-em-open`** = `settle` | `fade` | `media` with `--em-o` index (use `emOpen(i, type)`), a CSS-only first-viewport choreography. Never author the runtime's `data-em-t` / `-in` / `-img` / `-fx` / `-paused`. Lazy `img[loading=lazy]` in `#main` fade in automatically; `role=alert|status` play the message entrance automatically.

**Rules**: the first viewport (hero, page headers, likely LCP images, primary CTAs) uses `data-em-open` and is never opacity-hidden (`settle`/`media` only; `fade` only for sprigs/eyebrows). CMS rich text bodies never animate. Max 2 `clip` per viewport (only the home Support band arch uses it). Draw only hairlines the design already has (`<hr class="emma-hairline" data-em-reveal="rule">` replaced the borders on the programs list and team lists). A DOM swap that adds reveal targets is picked up by the MutationObserver; call `stagger()`/`reveal()` explicitly when the swap should not replay a full entrance (see `WhatWeDo.tsx`, `EventsFilter.tsx`).

**Debug / kill switch**: `?em_motion=0` → no motion classes, everything static (use for before/after perf). `?em_motion_debug=1` (tab; `=0` clears) or `localStorage.emMotionDebug='1'` → console log + outlines; `EmMotion.report()` tables every target. Reduced motion: DevTools › Rendering › prefers-reduced-motion.

**What moves where**: header entrance once per session; dropdowns/mobile sheet op+ty −8 → 0 300 eo, rows 30 ms stagger from 80 ms, close 200 ease-in (`display` allow-discrete), RM opacity only. Home hero: CSS openers (eyebrow fade, H1/lede/CTA settle, arch photo settles from 1.04 + soft parallax, sprig fades). What We Do: eyebrow → statement → primary hairline draws → rows fade stagger; collage `media`; switching program re-keys the photos and plays `swap()`. Events: featured card fade-up (on `/events` it is the lead: settle + eager photo), rows fade-up stagger, filter pills colour + press, list dims while fetching and re-staggers. Team/FAQ: hairline draws, rows fade 50 ms; `<details>` open via `::details-content` height (where supported) + answer op/ty 6 px, icon rotate 220; FAQ questions are first-viewport so they settle. Support band: arch window clip wipe + photo settle, copy +150. Donate/Volunteer/Program/About/Event headers: settle openers, arch/photo `media`. Stay Connected: busy button (spinner after 150 ms, ≥ 400 ms), revealed invite = message entrance. Footer: `data-em-motion="off"`. Gentle settle (home + about): once scrolling stops, a band within 60 px of the viewport top glides flush, one-way, never while input is held or text is selected, off under RM/kill switch. Hover zoom 1.03 only on the featured event card, while one of its links is hovered/focused.

**Deviations from the AbuOud spec (and why)**
- Runtime starts after hydration (from `template.tsx`), not inline in `<head>`: writing `data-em-*` attributes onto server-rendered elements before React hydrates triggers hydration-mismatch errors. Consequence: first-viewport choreography is CSS-only (`data-em-open`), which also means it never waits for JS.
- Page transitions use React `<ViewTransition>` (vendored canary React in Next 16) for client navigations — old page out 160 ease-in, new page in 320 eo after 90 ms, root (header/footer) holds then crossfades. `@view-transition { navigation: auto }` covers full-document loads. Same-pathname changes (`?type=` filter) don't transition.
- The header is not sticky, so `--em-header-h` is 0 and `scroll-padding-top` is 0; next.js gets `data-scroll-behavior="smooth"` so route changes scroll instantly.
- Dropped Shopify-only parts: theme editor, section events, legacy grids, rail sibling batching, skeletons, product card/cart/PDP motion.
- Motion CSS is ≈11.8 KB minified (spec budget 7 KB) because it also carries component motion that lived in each Liquid section in Abu Oud; the shared reveal/opener/VT core alone is ≈7.2 KB.
- The `(frontend)/not-found.tsx` 404 (unknown program/event slug) is rendered by Next through its error shell, where the head script does not run — so that page is static (correct, nothing hidden). In dev only, React logs "Encountered a script tag…" on it. Unmatched URLs still get Next's default 404 (no EMMA layout).
- Tailwind's default `--ease-in/-out/-in-out` theme variables are overridden by the motion tokens (no `ease-*` utilities are used).

---

## Page Structure

### Home (`app/(frontend)/page.tsx`)

```
┌─────────────────────────────────────────┐
│  NAV                                    │
│  Logo (left) | Links + Donate CTA (right│
├─────────────────────────────────────────┤
│  HERO                                   │
│  Headline, subheading, primary CTA      │
├─────────────────────────────────────────┤
│  EVENTS — RETREATS (full-width)         │
│  Image/bg left, text + CTA right        │
│  Description of what retreats are       │
├─────────────────────────────────────────┤
│  EVENTS — COMMUNITY MEETUPS (full-width)│
│  Text left, image/bg right (alternating)│
│  Description of what meetups are        │
├─────────────────────────────────────────┤
│  DONATE STRIP                           │
│  Short impact sentence + Donate button  │
├─────────────────────────────────────────┤
│  EMAIL CTA                              │
│  "Stay updated on events"               │
│  Name + Email input + Submit button     │
├─────────────────────────────────────────┤
│  FOOTER                                 │
│  Logo | Sitemap links | Donate link     │
│  Email collection input                 │
│  Copyright line                         │
└─────────────────────────────────────────┘
```

### Section Details

**Nav**
- Logo (left)
- Links: Home, About, Retreats, Events, Donate (styled as button using `--color-primary`)

**Hero**
- Full-width, with a modest background image or soft gradient using palette colors
- H1 in Alike, subheading in Source Sans Pro, CTA button to Donate page

**Retreats Section** (full-width, stacked)
- Layout: image/visual on one side, text on the other
- Content: what retreats are, who they're for, how to get involved
- Soft background using `--color-highlight` (`#EABFB7`)

**Community Meetups Section** (full-width, stacked)
- Layout: alternates side (text left, visual right)
- Content: what meetups are, upcoming or recurring info
- Background: white or `--color-bg`

**Donate Strip**
- Simple centered band using `--color-dark` (`#6E4E41`) as background, light text
- One line of impact copy + a single "Donate Now" button

**Email CTA**
- Background: `--color-contrast` (`#7F9272`) or soft neutral
- Heading: "Stay updated on our events"
- Fields: Email address input + Submit
- Keep it minimal — no distractions

**Footer**
- Logo top-left
- Sitemap: Home, About, Retreats, Events, Donate
- Donate link (text link or small button)
- Email collection (single input + subscribe button)
- Copyright line: `© [year] EMMA Foundation. All rights reserved.`

---

## Notes for Future Meetings

- [ ] Confirm final domain selection with client team
- [ ] Monitor `emmafoundation.com` / `.org` for availability
- [ ] Finalize body font (Muli confirmed — but verify client approval)
- [ ] Obtain final logo export from Canva
- [ ] Confirm donation platform/processor (e.g., Stripe, PayPal, Give Lively)
- [ ] Gather copy for About/Mission page from client
- [ ] Next meeting: **Thursday @ 11am**