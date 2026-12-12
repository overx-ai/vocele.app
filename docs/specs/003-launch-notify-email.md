---
id: 003
title: "Visitors leave an email to hear when Vocele launches"
status: in-progress
priority: p1
created: 2026-12-12
updated: 2026-12-12
repo: vocele-web
release:
story:
depends_on: []
conflicts_with: []
tasks: []
---

# SPEC 003 - Visitors leave an email to hear when Vocele launches

> **TL;DR**: while `APP_STORE_URL` is unset, every page carries a "notify me" pop-up that opens by itself once per
> visitor and from every download button. A same-origin Vercel function (`/notify`) stores the address in the shared
> subscriber list (`app_id` `vocele`) and sends the visitor back to the same page, `#notified` or `#notify-failed`.
> Single opt-in (owner, 2026-12-12).

## Why
Vocele is not on the App Store yet, but every "Download on the App Store" badge leads to `#download`, which shows the
same badge again. Visitors who want the app have nowhere to go.

## Decisions (owner, 2026-12-12)
- Storage: the shared subscriber service, tenant `vocele`, behind a Vercel function that holds its token
  (`SUBSCRIBERS_TOKEN`, Vercel env). Not the form-aggregator, no third-party form host.
- Single opt-in: the address is stored on submit; the privacy page explains the one launch email.
- Docker/nginx hosting is retired: the site is Vercel-only from this spec on.
- A pop-up, not a section at the bottom of the home page; it opens by itself once per visitor (owner, 2026-12-12,
  after seeing the inline version). One small script (`src/scripts/notify.ts`) does the auto-open; clicks use the
  native `popover` attribute.

## Behaviour
- `astro.config.mjs`: `output: 'hybrid'`, `@astrojs/vercel/serverless`. Every page stays prerendered; only
  `src/pages/notify.ts` (`prerender = false`, POST) runs.
- The form posts `email`, `lang`, `from` (the page's path) and an empty honeypot. A filled honeypot is answered as
  success, nothing stored. An unknown `lang` falls back to English; a `from` that is not a same-site path falls back
  to the language's home (no open redirect). Success (including "already subscribed") → 303 to `from#notified`; any
  other answer, a timeout or a missing token → `#notify-failed`.
- The pop-up (`NotifyForm.astro`, in `BaseLayout`) opens on the redirect's hash and shows the line by CSS `:target`.
- Auto-open: once per browser (`localStorage` `vocele.notify.shown`, set whenever it opens), after a delay, and never
  while the cookie banner is up. Storage unavailable → never auto-opens.
- While `APP_STORE_URL` is unset the header CTA reads "Notify me" and every App Store badge reads "Get notified at
  launch", all buttons opening the pop-up; setting the URL brings the badges back and removes the pop-up.
- `/privacy` gets a `#launch-list` section (email and language, one launch email, deleted after it or on request);
  "We do not send marketing email" is reworded to allow that one email.

## Tests
- `tests/notify.test.js`: success, API failure and honeypot paths of the handler.
- `tests/notify.test.js`: back to the sending page, never to another host.
- `tests/site.test.js`: `/notify` is the only function route; every home page carries the pop-up while the badge is off.
