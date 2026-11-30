import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";

await mkdir(new URL("../design/review/", import.meta.url), { recursive: true });

const base = process.argv[2] || "http://127.0.0.1:4175";
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const checks = [];
try {
  for (const path of ["/residence/", "/amenities/"]) {
    for (const width of [320, 390, 768, 1440]) {
      console.log(`Checking ${path} at ${width}px`);
      await page.setViewport({ width, height: 900 });
      await page.goto(`${base}${path}`, { waitUntil: "networkidle2" });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 650) {
          scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 70));
        }
      });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const broken = await page.evaluate(() => [...document.images].filter((image) => image.complete && !image.naturalWidth).map((image) => image.currentSrc));
      assert.deepEqual(broken, []);
      const invisible = await page.evaluate(() => [...document.querySelectorAll("main h1, main h2, main p")].filter((element) => !element.closest("details:not([open])") && getComputedStyle(element).opacity === "0").map((element) => element.textContent));
      assert.deepEqual(invisible, []);
      if (width === 390 || width === 1440) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `design/review/${path.split('/')[1]}-${width}-after.png`, fullPage: true });
      }
      checks.push({ path, width });
    }
  }

  await page.setViewport({ width: 390, height: 844 });
  await page.goto(`${base}/residence/`, { waitUntil: "networkidle2" });
  await page.$eval('.photo-gallery', (element) => element.scrollIntoView());
  for (let index = 1; index <= 6; index++) {
    await page.click(`[aria-label^="Show photograph ${index}:"]`);
    await page.waitForFunction((index) => document.querySelector(`[aria-label^="Show photograph ${index}:"]`)?.getAttribute("aria-pressed") === "true", {}, index);
    await page.$eval(`.photo-slide:nth-child(${index}) img`, (image) => image.decode());
  }
  await page.click('[aria-label="Next photograph"]');
  await page.waitForFunction(() => document.querySelector('[aria-label^="Show photograph 1:"]').getAttribute("aria-pressed") === "true");
  await page.focus('.photo-track');
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(() => document.querySelector('[aria-label^="Show photograph 2:"]').getAttribute("aria-pressed") === "true");
  await page.$eval('.residence-gallery', (element) => element.scrollIntoView());
  await (await page.$('.residence-gallery')).screenshot({ path: 'design/review/residence-gallery-mobile.png' });

  await page.goto(`${base}/amenities/`, { waitUntil: "networkidle2" });
  const summaries = await page.$$('.feature-detail summary');
  assert.equal(summaries.length, 5);
  for (let index = 0; index < summaries.length; index++) {
    await summaries[index].focus();
    // The first feature starts expanded; expand each of the remaining features.
    if (index !== 0) await page.keyboard.press("Enter");
    assert(await page.$eval(`.feature-detail:nth-child(${index + 1})`, (element) => element.open));
    assert.equal(await page.$$eval('.feature-detail[open]', (elements) => elements.length), 1);
    assert(await page.$eval(`.feature-detail:nth-child(${index + 1}) p`, (element) => element.textContent.trim().length > 0));
  }
  await summaries[1].focus();await page.keyboard.press("Enter");
  await (await page.$('.apartment-features')).screenshot({ path: 'design/review/amenities-features-mobile.png' });

  const staticPage = await browser.newPage();
  await staticPage.setJavaScriptEnabled(false);
  for (const path of ["/residence/", "/amenities/"]) {
    await staticPage.goto(`${base}${path}`, { waitUntil: "networkidle2" });
    const state = await staticPage.evaluate(() => ({
      hidden: [...document.querySelectorAll('main h1, main h2')].filter((element) => getComputedStyle(element).opacity === "0").length,
      canonical: document.querySelectorAll('link[rel="canonical"]').length,
      schema: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].find((node) => node['@type'] === 'ApartmentComplex')?.['@type'],
    }));
    assert.equal(state.hidden, 0);assert.equal(state.canonical, 1);assert.equal(state.schema, 'ApartmentComplex');
  }
  assert.deepEqual(errors, []);
  const report = { base, checks, gallery: "All six photos, indicators, wraparound and keyboard navigation passed", features: "All five features accessible by keyboard; exclusive expansion passed", staticContent: "Both pages have visible headings, canonical URLs and ApartmentComplex schema without JavaScript", browserErrors: errors };
  await writeFile('design/review/property-pages-verification.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally { await browser.close(); }
