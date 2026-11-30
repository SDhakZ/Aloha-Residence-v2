import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';

// Run only after the owner has saved v2 verification in EmailJS. These requests
// must be rejected before email delivery; never run this against an unchecked template.
assert(process.argv.includes('--confirm-enabled'), 'Confirm EmailJS v2 verification is enabled before running this test.');
const env = Object.fromEntries((await readFile('.env', 'utf8')).split('\n').filter(line => /^[A-Z_]+=/.test(line)).map(line => {
  const index = line.indexOf('=');
  return [line.slice(0, index), line.slice(index + 1).trim().replace(/^['"]|['"]$/g, '')];
}));
const results = [];
for (const token of [null, 'invalid-captcha-test-token']) {
  const form = new FormData();
  for (const [name, value] of Object.entries({
    service_id: env.VITE_APP_EMAIL_SERVICE_KEY,
    template_id: env.VITE_APP_EMAIL_TEMPLATE_KEY,
    user_id: env.VITE_APP_EMAIL_SECRET_KEY, // EmailJS browser public key, not a server secret.
    lib_version: '4.4.1',
    fullName: 'Aloha CAPTCHA rejection test',
    email: 'info@aloharesidence.net',
    message: 'Owner-authorised CAPTCHA rejection test. This message must not be delivered.',
    ...(token && { 'g-recaptcha-response': token }),
  })) {
    assert(value, `Missing browser configuration: ${name}`);
    form.append(name, value);
  }
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send-form', {
    method: 'POST', body: form,
    headers: { Origin: 'https://aloharesidence.net', Referer: 'https://aloharesidence.net/contact/' },
    signal: AbortSignal.timeout(20000),
  });
  const text = await response.text();
  assert(response.status >= 400 && /captcha/i.test(text), `Expected CAPTCHA rejection; received ${response.status}: ${text}`);
  results.push({ test: token ? 'Invalid token' : 'Missing token', status: response.status, result: text });
}
await writeFile('design/review/captcha-server-verification.json', JSON.stringify({ results, positiveChallenge: 'Requires a human-completed live enquiry; negative checks do not establish correct secret-key pairing' }, null, 2));
console.log('EmailJS rejected missing and invalid CAPTCHA tokens. A human-completed positive test remains required.');
