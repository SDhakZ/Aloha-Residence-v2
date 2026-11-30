import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer';

// Every CAPTCHA and email request is intercepted. This never sends an enquiry.
const base = process.argv[2] || 'http://127.0.0.1:4175';
const browser = await puppeteer.launch({ headless: true });
const checks = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  const runtimeErrors = [];
  let sdkLoads = 0;
  let emailCalls = 0;
  let deliveryFails = false;
  let lastPayload = '';
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  await page.setRequestInterception(true);
  page.on('request', async (request) => {
    if (request.url().startsWith('https://www.google.com/recaptcha/api.js')) {
      sdkLoads++;
      await request.respond({ status: 200, contentType: 'application/javascript', body: `
        window.mockWidgets = [];
        window.grecaptcha = {
          render(container, options) {
            const widget = { token: '', options };
            const id = window.mockWidgets.push(widget) - 1;
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.mockCaptcha = '';
            button.textContent = 'Complete mock verification';
            button.style.width = options.size === 'compact' ? '164px' : '304px';
            button.style.height = '78px';
            button.onclick = () => { widget.token = 'mock-token'; options.callback(widget.token); };
            container.appendChild(button);
            window.mockExpire = () => { widget.token = ''; options['expired-callback'](); };
            window.mockFailure = () => { widget.token = ''; options['error-callback'](); };
            return id;
          },
          getResponse(id) { return window.mockWidgets[id].token; },
          reset(id) { window.mockWidgets[id].token = ''; }
        };
        setTimeout(() => window.alohaCaptchaLoaded(), 0);
      ` });
    } else if (request.url().startsWith('https://api.emailjs.com/')) {
      emailCalls++;
      lastPayload = request.postData() || await request.fetchPostData();
      await request.respond({ status: deliveryFails ? 500 : 200, contentType: 'text/plain', headers: { 'Access-Control-Allow-Origin': '*' }, body: deliveryFails ? 'Mock failure' : 'OK' });
    } else if (!request.url().startsWith(base) && !request.url().startsWith('data:')) {
      await request.abort();
    } else {
      await request.continue();
    }
  });
  const submit = () => page.click('form button[type="submit"]');
  const fill = async (name, email, message) => {
    await page.$eval('[name="fullName"]', (el, value) => { el.value = value; }, name);
    await page.$eval('[name="email"]', (el, value) => { el.value = value; }, email);
    await page.$eval('[name="message"]', (el, value) => { el.value = value; }, message);
  };
  const feedback = async (part) => page.waitForFunction((text) => [...document.querySelectorAll('[role="status"], [role="alert"]')].some((el) => el.textContent.includes(text)), {}, part);
  await page.goto(base + '/contact/', { waitUntil: 'networkidle0' });
  await page.click('.analytics-choice-actions button');
  assert.equal(sdkLoads, 0, 'CAPTCHA should not load before submission');
  await submit();
  await page.waitForSelector('#contact-fullName-error');
  assert.equal(await page.$eval(':focus', (el) => el.name), 'fullName');
  assert.equal(emailCalls, 0);
  checks.push('Invalid fields are described and focus moves to the first error');

  const longMessage = 'Please confirm serviced stay availability. ' + 'x'.repeat(4900);
  await fill('शरण धाख्वा', 'guest@example.test', longMessage);
  await page.waitForSelector('[data-mock-captcha]');
  await submit();
  await feedback('Please complete');
  assert.equal(emailCalls, 0);
  await page.evaluate(() => window.mockFailure());
  await feedback('Verification couldn’t load');
  assert.equal(await page.$eval('[name="message"]', (el) => el.value), longMessage);
  await page.click('.contact-verification button.site-text-link');
  await page.waitForSelector('[data-mock-captcha]');
  await page.click('[data-mock-captcha]');
  await page.evaluate(() => window.mockExpire());
  await submit();
  await feedback('Please complete');
  assert.equal(emailCalls, 0);
  assert.equal(await page.$eval('form button[type="submit"]', (el) => el.disabled), false);
  checks.push('Incomplete, expired and failed verification block sending and preserve input; retry works');
  await page.click('[data-mock-captcha]');
  deliveryFails = true;
  await submit();
  await feedback('couldn’t confirm delivery');
  assert.equal(await page.$eval('[name="message"]', (el) => el.value), longMessage);
  assert(lastPayload.includes(longMessage), 'Long messages must not be truncated to 500 characters');
  assert(lastPayload.includes('mock-token'));
  assert(lastPayload.includes('g-recaptcha-response'));
  assert(!lastPayload.includes('recaptcha_token'));
  assert.equal(await page.evaluate(() => window.mockWidgets.at(-1).options.sitekey), '6LccnTkuAAAAAJ4ZGISl3LDJzzzQllpt2ktMjgL7');
  assert.equal(await page.$$eval('form [name="recaptcha_token"]', (els) => els.length), 0);
  checks.push('Delivery failure keeps input; full message and token are sent only in the detached payload');

  deliveryFails = false;
  await submit();
  await feedback('Please complete');
  assert.equal(emailCalls, 1, 'A used token must be reset after delivery failure');
  await page.click('[data-mock-captcha]');
  await submit();
  await feedback('Your enquiry has been sent');
  assert.equal(emailCalls, 2);
  assert.equal(await page.$eval('[name="message"]', (el) => el.value), '');
  checks.push('Successful mock delivery clears inputs and displays persistent confirmation');

  for (let i = 0; i < 3; i++) {
    await page.click('button[aria-label="Open navigation"]');
    await page.waitForSelector('.mobile-menu a[href="/residence/"]');
    await page.click('.mobile-menu a[href="/residence/"]');
    await page.waitForSelector('.property-answers');
    await page.click('button[aria-label="Open navigation"]');
    await page.waitForSelector('.mobile-menu a[href="/contact/"]');
    await page.click('.mobile-menu a[href="/contact/"]');
    await page.waitForSelector('form');
  }
  await fill('Guest Test', 'guest@example.test', 'Please share the rental terms.');
  await page.focus('[name="fullName"]');
  await page.waitForSelector('[data-mock-captcha]');
  await page.click('[data-mock-captcha]');
  await submit();
  await feedback('Your enquiry has been sent');
  assert.equal(sdkLoads, 1, 'Navigation must reuse the initialised CAPTCHA SDK');
  assert.deepEqual(runtimeErrors, []);
  checks.push('Repeated client navigation reuses one SDK and produces no runtime errors');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  assert.equal(overflow, false);
  await page.waitForFunction(() => getComputedStyle(document.querySelector('form [role="status"]')).opacity === '1');
  await page.setViewport({ width: 320, height: 844 });
  await page.reload({ waitUntil: 'networkidle0' });
  await page.focus('[name="fullName"]');
  await page.waitForSelector('[data-mock-captcha]');
  assert.equal(await page.evaluate(() => window.mockWidgets.at(-1).options.size), 'compact');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  checks.push('Compact v2 widget fits a 320px screen');
  await mkdir('design/review', { recursive: true });
  await page.screenshot({ path: 'design/review/contact-mobile.png', fullPage: true });
  await writeFile('design/review/contact-verification.json', JSON.stringify({ base, checks, sdkLoads, emailCalls, liveMessagesSent: 0 }, null, 2));
  console.log(`Contact checks passed: ${checks.length} scenarios; no live enquiries sent.`);
} finally {
  await browser.close();
}
