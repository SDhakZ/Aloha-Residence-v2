import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";
import { request as httpRequest } from "node:http";
import { getPageSeo, pageRegistry, property, site } from "../src/config/seo.js";
import { layoutsData } from "../src/config/apartmentLayouts.js";

const base = process.argv[2] || "http://127.0.0.1:4175";
const apache = process.argv[3]; // Optional unprivileged Apache preview, e.g. http://127.0.0.1:4180
const evidence = [];
await mkdir(new URL("../design/review/", import.meta.url), { recursive: true });
const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setJavaScriptEnabled(false);
  for (const [route, definition] of Object.entries(pageRegistry)) {
    const expected = getPageSeo(route);
    const response = await page.goto(base + route, { waitUntil: "domcontentloaded" });
    assert.equal(response.status(), 200);
    const actual = await page.evaluate(() => ({
      title: document.title,
      titles: document.querySelectorAll('title').length,
      canonical: [...document.querySelectorAll('link[rel="canonical"]')].map((element) => element.href),
      description: [...document.querySelectorAll('meta[name="description"]')].map((element) => element.content),
      ogTitle: document.querySelector('meta[property="og:title"]')?.content,
      ogUrl: document.querySelector('meta[property="og:url"]')?.content,
      h1: document.querySelectorAll('main h1').length,
      schema: [...document.querySelectorAll('script[type="application/ld+json"]')].map((element) => JSON.parse(element.textContent)),
      internalLinks: [...document.querySelectorAll('a[href^="/"]')].map((element) => element.getAttribute('href')),
    }));
    assert.equal(actual.title, expected.title);
    assert.equal(actual.titles, 1);
    assert.deepEqual(actual.canonical, [expected.canonical]);
    assert.deepEqual(actual.description, [expected.description]);
    assert.equal(actual.ogTitle, expected.title);
    assert.equal(actual.ogUrl, expected.canonical);
    assert.equal(actual.h1, 1);
    assert.deepEqual(actual.schema, [expected.schemaMarkup]);
    if (!definition.legal) {
      const entity = actual.schema[0]['@graph'].find((node) => node['@id'] === property['@id']);
      assert(entity && entity['@type'] === 'ApartmentComplex');
      assert.equal(entity.address.postalCode, undefined);
      assert.equal(entity.telephone, undefined);
      assert.equal(entity.email, "info@aloharesidence.net");
    }
    for (const href of actual.internalLinks) {
      const path = new URL(href, site.origin).pathname;
      if (Object.keys(pageRegistry).some((known) => known !== '/' && path === known.slice(0, -1))) {
        assert.fail(`Noncanonical internal link on ${route}: ${href}`);
      }
    }
    evidence.push({ route, title: actual.title, canonical: actual.canonical[0], schema: 'matches shared registry', JavaScript: 'disabled' });
  }

  await page.goto(base + '/layouts/', { waitUntil: 'domcontentloaded' });
  for (const layout of layoutsData) {
    assert.equal(await page.$eval(`#${layout.slug} p`, (element) => element.textContent), layout.description);
    assert(await page.$(`a[href="#${layout.slug}"]`));
  }
  const dimensions = await page.$$eval('.layout-details img', (images) => images.map((image) => ({ width: Number(image.getAttribute('width')), height: Number(image.getAttribute('height')) })));
  assert(dimensions.every(({ width, height }) => width > 0 && height > 0));
  for (const route of ['/residence/', '/amenities/']) {
    await page.goto(base + route, { waitUntil: 'domcontentloaded' });
    assert.equal(await page.$$eval('.property-answers article', (elements) => elements.length), 3);
  }
  await page.goto(base + '/contact/', { waitUntil: 'domcontentloaded' });
  assert.equal(await page.$eval('form', (form) => {
    for (let node = form; node; node = node.parentElement) {
      if (getComputedStyle(node).opacity === '0') return false;
    }
    return true;
  }), true, 'Contact details must be visible without entrance animations or JavaScript');

  const xml = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(urls, Object.keys(pageRegistry).map((route) => site.origin + route));
  assert(!xml.includes('2026-01-26'));
  const errorPage = await readFile(new URL('../dist/404.html', import.meta.url), 'utf8');
  assert(errorPage.includes('noindex, follow'));
  assert(!errorPage.includes('rel="canonical"'));

  if (apache) {
    const request = (path, host = 'aloharesidence.net', protocol = 'https') => new Promise((resolve, reject) => {
      const req = httpRequest(apache + path, { headers: { Host: host, 'X-Forwarded-Proto': protocol } }, (response) => {
        let body = '';
        response.setEncoding('utf8');
        response.on('data', (chunk) => { body += chunk; });
        response.on('end', () => resolve({ status: response.statusCode, headers: new Headers(response.headers), text: async () => body }));
      });
      req.on('error', reject);
      req.end();
    });
    for (const route of Object.keys(pageRegistry)) {
      const response = await request(route);
      assert.equal(response.status, 200, `${route} should serve its own static page`);
      if (route !== '/') {
        for (const [host, protocol] of [['aloharesidence.net', 'https'], ['www.aloharesidence.net', 'http']]) {
          const redirect = await request(route.slice(0, -1), host, protocol);
          assert.equal(redirect.status, 301);
          assert.equal(redirect.headers.get('location'), site.origin + route);
        }
      }
    }
    for (const path of ['/page-that-does-not-exist', '/llms.txt', '/images/missing.webp']) {
      const response = await request(path);
      assert.equal(response.status, 404, `Expected genuine HTTP 404 for ${path}`);
      const body = await response.text();
      assert(body.includes('noindex, follow'));
      assert(!body.includes('rel="canonical"'));
    }
    for (const [host, protocol] of [['www.aloharesidence.net', 'https'], ['aloharesidence.net', 'http']]) {
      const response = await request('/', host, protocol);
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), site.origin + '/');
    }
    evidence.push({ apache: 'Static pages, canonical redirects and HTTP 404 responses passed' });
  }
  await writeFile(new URL('../design/review/seo-implementation-verification.json', import.meta.url), JSON.stringify({ base, evidence, checks: ['Registry matches raw HTML and JSON-LD', 'All four floor-plan descriptions without JavaScript', 'Answer content without JavaScript', 'Canonical internal links', 'Generated sitemap', '404 page noindex', 'Floor-plan image dimensions'], productionHost: base === site.origin ? 'Live raw HTML verified; see deployment-verification.json for HTTP checks' : 'Local preview; production status is recorded separately' }, null, 2));
  console.log(`SEO checks passed for ${Object.keys(pageRegistry).length} static pages${apache ? ', including local Apache HTTP status/redirect checks' : ''}.`);
} finally {
  await browser.close();
}
