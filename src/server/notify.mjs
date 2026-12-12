// Plain JS so `node --test` imports it as the function does.
export const SUBSCRIBERS_URL = 'https://api.overx.ai/subscribers';
export const SUBSCRIBERS_APP = 'vocele';
export const NOTIFIED = 'notified';
export const NOTIFY_FAILED = 'notify-failed';
export const HONEYPOT = 'website';
export const NOTIFY_POPOVER = 'notify';
// A same-site path only: anything else (another host, `//host`) would make /notify an open redirect.
const SAME_SITE_PATH = /^\/(?!\/)[\w\-\/]*$/;
const TIMEOUT_MS = 8000;

export async function subscribe(form, { langs, homeOf, token = process.env.SUBSCRIBERS_TOKEN, fetchImpl = fetch }) {
  const asked = String(form.get('lang') ?? '');
  const lang = langs.includes(asked) ? asked : langs[0];
  const from = String(form.get('from') ?? '');
  const page = SAME_SITE_PATH.test(from) ? from : homeOf(lang);
  const back = (hash) => new Response(null, { status: 303, headers: { Location: `${page}#${hash}` } });
  // A filled honeypot is a bot: answered like a success so it learns nothing, and nothing is stored.
  if (form.get(HONEYPOT)) return back(NOTIFIED);
  const email = String(form.get('email') ?? '').trim();
  if (!email) return back(NOTIFY_FAILED);
  if (!token) {
    console.error('notify: SUBSCRIBERS_TOKEN is not set');
    return back(NOTIFY_FAILED);
  }
  try {
    const res = await fetchImpl(`${SUBSCRIBERS_URL}/${SUBSCRIBERS_APP}`, {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ email, anonymous_id: crypto.randomUUID(), language: lang }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.ok) return back(NOTIFIED);
    console.error(`notify: subscriber service answered ${res.status}`);
  } catch (err) {
    console.error(`notify: subscriber service unreachable: ${err.name}`);
  }
  return back(NOTIFY_FAILED);
}
