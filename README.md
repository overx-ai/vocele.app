# vocele-web

Marketing site for **Vocele** (vocele.app), the AI language-coaching app.
Per-product frontend → lives in `apps/` per the monorepo layout rules.

## What this is

A **statically rendered** multi-page marketing site (landing, pricing, FAQ, legal),
in English + Spanish (es-MX). Every page is fully-rendered HTML at build time.

## Stack — and why it diverges from the other web apps here

The other frontends in `apps/` (`1ak-storefront`, `admin-console-web`) are **Vite +
React SPAs**. This one is **[Astro](https://astro.build) in static output mode**. That
divergence is deliberate and specific to this app's job:

| | SPA (1ak-storefront) | This site (Astro static) |
|---|---|---|
| Render | Client-side JS | Pre-rendered HTML at build |
| Crawler sees | Empty shell until JS runs | Full content, zero JS |
| SEO approach | Needs the `1ak-bff` **Rendertron** prerender layer | None needed — HTML *is* the output |
| Right for | Logged-in app behind auth | Public marketing pages that must rank |

The entire point of this site is SEO and perfect crawler/AI-answer-engine rendering.
A client-rendered SPA is the wrong tool for that (it ships an empty `<div id="root">`
and needs a separate prerender proxy to be indexable). Astro static emits real HTML
per URL, so Google, Bing, GPTBot, PerplexityBot, and ClaudeBot get everything with no
JS execution and no Rendertron. It deploys to Vercel
(`git push origin master`); every page is prerendered and the one server route is the launch-notify form's POST
(spec 003).

(There is a separate copy of this site in the iOS app repo at
`ios-claude-hello/website`. Treat **this** one as canonical — the deploy pipeline lives
in this monorepo. The iOS-repo copy can be retired.)

## Design system — "Bold Poster"

The marketing site runs the **"Bold Poster"** display direction: the **Outfit**
display face (uppercase, tight tracking), `2px #1c1c1e` ink rules, full-bleed
color-blocked sections, hard offset shadows (`8px 8px 0 <accent>`, no blur), and
marquee tickers. This is a **deliberate divergence** from the iOS app's rounded /
soft-shadow language — it's a marketing surface, not the product UI. Do **not**
"correct" it back to the app mirror.

What still mirrors the app (keep in sync — same rule as the app's DESIGN.md mirror):
the **color tokens** in `src/styles/global.css` — the six feature gradients (pink
Talk/Luna, periwinkle Lorenzo, cyan Accent, …), plus spacing and radii — are still
1:1 from `AppColors.swift` / `UIConstants.swift`. What's web-only and has **no** app
mirror: the Outfit `--font-display`, `--border-bold`, and the offset-shadow helpers.

- **Outfit is self-hosted** — `public/fonts/outfit-latin.woff2` (variable, latin
  subset), one same-origin request, `@font-face` in `global.css`, preloaded in
  `BaseLayout`. Display type only; body copy stays on the system stack. `ui-rounded`
  remains the fallback, so a missing webfont still renders SF Pro Rounded on Apple
  devices. (This replaces the previous strictly-zero-webfont setup; the perf hit is a
  single preloaded subset, CSS still inlined.)
- **Light-only (v1)** — the Bold Poster comps have no dark variants, so the site
  forces `color-scheme: light`; the old `prefers-color-scheme: dark` token block was
  removed. Re-add dark treatments if/when they're designed.

## Develop

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # -> .vercel/output/ (pages in static/)
```

No env vars required to run (the launch-notify form fails softly without `SUBSCRIBERS_TOKEN`). `PUBLIC_SITE_URL`
overrides the canonical origin at build time (defaults to `https://vocele.app`).

## Pages

`/`, `/pricing`, `/faq`, `/fair-use`, `/privacy`,
`/terms`, `/404` and the Spanish equivalents at `/es`, `/es/pricing`, `/es/faq`, `/es/fair-use`. English is the default locale (no `/en` prefix);
Spanish is prefixed `/es`. This mirrors the App Store listing strategy (broad en-US,
English-first es-MX) documented in `ios-claude-hello/marketing/001-aso-offer-strategy.md`.

**Blog:** `/blog` + `/es/blog` (index pages, locale twins) and keyword-targeted
articles under `/blog/<slug>` (en) and `/es/blog/<es-slug>` (es-MX). Articles are
**original per locale, never translations** — each is self-canonical with no
hreflang twin. Register new articles in `src/blog-posts.ts` (that alone wires the
sitemap + index pages); content briefs and strategy live in [`blog/`](blog/INDEX.md).

## SEO / AI-indexing (already wired)

**Full reference + gotchas: [docs/001-seo-crawlability.md](docs/001-seo-crawlability.md).**
The one rule: `src/site-pages.ts` is the single source of truth for routes + which
have a Spanish twin — both the `<head>` hreflang and the sitemap read from it, so
they can't drift. Register every new page there.

- Fully static HTML, one `<h1>` per page, semantic landmarks
- Per-page `<title>`, meta description, self-canonical, `hreflang` (en-US / es-MX /
  x-default) — English-only pages (privacy/terms) emit a canonical but **no** hreflang
- `robots` meta: `index,follow,max-image-preview:large,max-snippet:-1` (noindex on 404)
- Open Graph + Twitter cards; `public/og-image.jpg` (1200×675; dims hardcoded in
  `BaseLayout` — keep in sync)
- JSON-LD: `WebSite` (homes), `Organization`, `SoftwareApplication` (with pricing, both
  locales), `FAQPage`, `BreadcrumbList`
- `public/robots.txt` allowlisting AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
- `public/llms.txt` structured summary for AI assistants
- `sitemap.xml` **generated at build** by `src/pages/sitemap.xml.ts` from the manifest
  (no `@astrojs/sitemap` — it crashed on astro@4.16; see `astro.config.mjs`)
- `vercel.json` (`cleanUrls`, `trailingSlash: false`) 301s trailing slashes to the non-trailing canonical form

## Deploy

`git push origin master` → Vercel builds and serves it (setup in
[docs/002-deployment.md](docs/002-deployment.md)). No SPA fallback: a missing path is a real 404, and
`src/pages/404.astro` client-redirects humans to the locale-appropriate home. The launch-notify form needs the
`SUBSCRIBERS_TOKEN` env var on the Vercel project (spec 003).

## Pre-launch checklist (content, not infra)

Carried over from the site build — do not ship without these:

1. **Real screenshots** — the hero "phone mockup" is a hand-built CSS approximation;
   replace with actual app screenshots, and regenerate `og-image.jpg` (1200×675) from a real design.
2. **Official App Store badge + real URL** — `AppStoreBadge.astro` is a placeholder
   (`href="#"`).
3. **Legal review** — the legal pack (`src/data/{privacy,terms,fair-use}.ts`, facts in
   `src/data/facts.ts`) is an honest draft, not legal advice. `npm test` runs
   `scripts/check-legal.mjs`, which keeps `/privacy`'s App Store labels equal to the app's privacy
   manifest and blocks tracking denials, internal vendor names, a second email, an address or a
   phone number. The subscription-disclosure copy must still match App Store Connect and the in-app
   paywall (the "Three-Surface Check"), and the policy is published only after the app and backend
   changes it describes have deployed (`OWNER_NOTES` in `src/data/facts.ts`).
4. **90-day guarantee copy is intentionally absent** from pricing until the in-app
   checkpoint tracker (`ios-claude-hello/docs/specs/020-gamification-progress-system.md`)
   ships — publishing an unbacked guarantee is a refund/support liability.
5. Confirm all three subscription prices match the app's subscription configuration once wired.
   The one contact address is `CONTACT_EMAIL` in `src/data/facts.ts`.
