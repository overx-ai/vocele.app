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

> **TL;DR**: while `APP_STORE_URL` is unset, the home page's `#download` block is a "notify me" form. A same-origin
> Vercel function (`/notify`) stores the address in the shared subscriber list (`app_id` `vocele`) and sends the
> visitor back to `#notified` or `#notify-failed`. Zero client JS stays true; single opt-in (owner, 2026-12-12).

## Why
Vocele is not on the App Store yet, but every "Download on the App Store" badge leads to `#download`, which shows the
same badge again. Visitors who want the app have nowhere to go.

## Decisions (owner, 2026-12-12)
- Storage: the shared subscriber service, tenant `vocele`, behind a Vercel function that holds its token
  (`SUBSCRIBERS_TOKEN`, Vercel env). Not the form-aggregator, no third-party form host.
- Single opt-in: the address is stored on submit; the privacy page explains the one launch email.
- Docker/nginx hosting is retired: the site is Vercel-only from this spec on.

## Behaviour
- `astro.config.mjs`: `output: 'hybrid'`, `@astrojs/vercel/serverless`. Every page stays prerendered; only
  `src/pages/notify.ts` (`prerender = false`, POST) runs.
- The form posts `email`, `lang` and an empty honeypot. A filled honeypot is answered as success, nothing stored.
  An unknown `lang` falls back to English. Success (including "already subscribed") → 303 to the language's home
  `#notified`; any other answer, a timeout or a missing token → `#notify-failed`.
- The confirmation is CSS `:target` on two hidden lines in the form block: no script, no new page.
- While `APP_STORE_URL` is unset the final CTA shows the form instead of the badge and the hero badge reads "Get
  notified at launch"; setting the URL brings the badges back and removes the form.
- `/privacy` gets a `#launch-list` section (email and language, one launch email, deleted after it or on request);
  "We do not send marketing email" is reworded to allow that one email.

## Tests
- `tests/notify.test.js`: success, API failure and honeypot paths of the handler.
- `tests/site.test.js`: `/notify` is the only function route; the home page carries the form while the badge is off.
