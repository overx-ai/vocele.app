import type { APIRoute } from 'astro';
import { LIVE_LANGS } from '../i18n/locales';
import { localePath } from '../site-pages';
import { subscribe } from '../server/notify.mjs';

export const prerender = false;

export const POST: APIRoute = async ({ request }) =>
  subscribe(await request.formData().catch(() => new FormData()), {
    langs: LIVE_LANGS,
    homeOf: (lang: (typeof LIVE_LANGS)[number]) => localePath(lang, ''),
  });
