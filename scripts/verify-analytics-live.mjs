import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer';

// Sends two labelled QA visits to the owner's GA4 property; no test leads.
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const requests = [];
  const responses = [];
  page.on('request', request => {
    if (!request.url().includes('google-analytics.com/g/collect')) return;
    const url = new URL(request.url());
    if (url.searchParams.get('en') === 'page_view') requests.push({ id: url.searchParams.get('tid'), location: url.searchParams.get('dl'), referrer: url.searchParams.get('dr') });
  });
  page.on('response', response => {
    if (response.url().includes('google-analytics.com/g/collect')) responses.push(response.status());
  });
  await page.goto('https://aloharesidence.net/?qa_probe=measurement#qa_probe', { waitUntil: 'networkidle2' });
  assert.equal(requests.length, 0);
  await page.click('.analytics-choice-actions button:nth-child(2)');
  await page.waitForFunction(() => Boolean(window.google_tag_manager), { timeout: 20000 });
  for (let i = 0; i < 60 && requests.length < 1; i++) await new Promise(resolve => setTimeout(resolve, 250));
  await new Promise(resolve => setTimeout(resolve, 1000));
  assert.equal(requests.length, 1, 'Initial view must not be counted twice');
  await page.click('header a[href="/residence/"]');
  await page.waitForSelector('.property-answers');
  for (let i = 0; i < 60 && requests.length < 2; i++) await new Promise(resolve => setTimeout(resolve, 250));
  assert.equal(requests.length, 2);
  assert(requests.every(request => request.id === 'G-WGJYBRX3HD' && !request.location.includes('qa_probe')));
  assert.equal(requests[1].referrer, 'https://aloharesidence.net/');
  for (let i = 0; i < 60 && responses.filter(status => status === 204).length < 2; i++) await new Promise(resolve => setTimeout(resolve, 250));
  assert(responses.filter(status => status === 204).length >= 2);
  await writeFile('design/review/analytics-live-verification.json', JSON.stringify({ requests, acceptedResponses: responses, liveTestVisits: 2, testLeads: 0 }, null, 2));
  console.log('Live GA4 accepted exactly one initial view and one client navigation view; query and fragment omitted.');
} finally { await browser.close(); }
