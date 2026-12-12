import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subscribe, HONEYPOT } from '../src/server/notify.mjs';

const opts = (fetchImpl) => ({ token: 't', langs: ['en', 'es'], homeOf: (l) => (l === 'en' ? '/' : `/${l}`), fetchImpl });
const form = (fields) => { const f = new FormData(); for (const [k, v] of Object.entries(fields)) f.set(k, v); return f; };

test('stores the address and lands on #notified in the visitor’s language', async () => {
  let sent;
  const res = await subscribe(form({ email: ' a@b.co ', lang: 'es' }), opts(async (url, init) => { sent = { url, ...init }; return new Response('{}'); }));
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/es#notified');
  assert.equal(sent.url, 'https://api.overx.ai/subscribers/vocele');
  assert.equal(sent.headers.authorization, 'Bearer t');
  assert.deepEqual({ ...JSON.parse(sent.body), anonymous_id: 'x' }, { email: 'a@b.co', anonymous_id: 'x', language: 'es' });
});

test('an API error, an unknown language or a missing token lands on #notify-failed', async () => {
  const res = await subscribe(form({ email: 'a@b.co', lang: 'xx' }), opts(async () => new Response('', { status: 500 })));
  assert.equal(res.headers.get('location'), '/#notify-failed');
  const noToken = await subscribe(form({ email: 'a@b.co', lang: 'en' }), { ...opts(), token: '' });
  assert.equal(noToken.headers.get('location'), '/#notify-failed');
});

test('goes back to the page it was sent from, never to another host', async () => {
  const ok = async () => new Response('{}');
  assert.equal((await subscribe(form({ email: 'a@b.co', lang: 'es', from: '/es/pricing' }), opts(ok))).headers.get('location'), '/es/pricing#notified');
  for (const from of ['//evil.test/x', '/\\evil.test', 'https://evil.test', '/a?b']) {
    assert.equal((await subscribe(form({ email: 'a@b.co', lang: 'es', from }), opts(ok))).headers.get('location'), '/es#notified');
  }
});

test('a filled honeypot stores nothing', async () => {
  const res = await subscribe(form({ email: 'a@b.co', lang: 'en', [HONEYPOT]: 'spam' }), opts(async () => assert.fail('no fetch')));
  assert.equal(res.headers.get('location'), '/#notified');
});
