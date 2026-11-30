import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer';

const preview = process.argv[2] || 'http://127.0.0.1:4175';
const origin = 'https://aloharesidence.net';
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  let tagLoads = 0;
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setRequestInterception(true);
  page.on('request', async request => {
    try {
      if (request.url().startsWith('https://www.googletagmanager.com/gtag/js')) {
        tagLoads++;
        await request.respond({ status: 200, contentType: 'application/javascript', body: '/* Mock Google SDK: no telemetry transmitted */' });
      } else if (request.url().startsWith(origin + '/')) {
        const response = await fetch(preview + request.url().slice(origin.length));
        await request.respond({ status: response.status, contentType: response.headers.get('content-type'), body: Buffer.from(await response.arrayBuffer()) });
      } else await request.abort();
    } catch { await request.abort().catch(() => {}); }
  });
  await page.goto(origin + '/?email=private@example.test#private', { waitUntil: 'networkidle0', referer: 'https://www.google.com/search?q=private' });
  assert.equal(tagLoads, 0);
  assert.equal(await page.evaluate(() => window.dataLayer), undefined);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.screenshot({ path: 'design/review/analytics-choice-mobile.png' });
  await page.click('.analytics-choice-actions button');
  await page.reload({ waitUntil: 'networkidle0' });
  assert.equal(tagLoads, 0);
  assert.equal(await page.$('.analytics-choice'), null);
  await page.evaluate(() => window.dispatchEvent(new Event('aloha-cookie-settings')));
  await page.waitForSelector('.analytics-choice');
  await page.click('.analytics-choice-actions button:nth-child(2)');
  await page.waitForFunction(() => Boolean(window.dataLayer));
  await page.click('button[aria-label="Open navigation"]');
  await page.waitForSelector('.mobile-menu');
  await page.click('.mobile-menu a[href="/residence/"]');
  await page.waitForSelector('.property-answers');
  const events = await page.evaluate(() => window.dataLayer.map(args => Array.from(args)));
  const views = events.filter(([command, name]) => command === 'event' && name === 'page_view');
  assert.equal(views.length, 2, 'One event per visit, including StrictMode');
  assert.equal(views[0][2].page_location, origin + '/');
  assert.equal(views[1][2].page_referrer, origin + '/');
  assert(!JSON.stringify(events).includes('private'));
  assert(events.some(([command, , config]) => command === 'config' && config.send_page_view === false));
  assert(events.some(([command, field, value]) => command === 'set' && field === 'send_page_view' && value === false));
  assert(events.some(([command, , consent]) => command === 'consent' && consent.ad_storage === 'denied'));
  assert.equal(tagLoads, 1);
  await page.evaluate(() => { document.cookie = '_ga=test;path=/'; window.dispatchEvent(new Event('aloha-cookie-settings')); });
  await page.waitForSelector('.analytics-choice');
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('.analytics-choice-actions button')]);
  assert.equal(tagLoads, 1, 'Withdrawal must not load the tag again');
  assert.equal(await page.evaluate(() => document.cookie.includes('_ga=')), false);
  assert.deepEqual(errors, []);
  await writeFile('design/review/analytics-verification.json', JSON.stringify({ checks: ['No Google tag before consent or after rejection', 'Preference persists', 'One sanitized page view per client navigation', 'Advertising consent denied', 'One SDK load', 'Withdrawal clears GA cookies and stops loading', 'No personal query/fragment data transmitted', 'Mobile banner fits'], liveTelemetrySent: false, tagLoads }, null, 2));
  console.log('Analytics consent and SPA checks passed; no live telemetry sent.');
} finally { await browser.close(); }
