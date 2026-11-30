// Run against the dev server or a static production preview:
// node scripts/verify-site.mjs http://127.0.0.1:5173
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";
import { getPageSeo } from "../src/config/seo.js";

const base = process.argv[2] || "http://127.0.0.1:5173";
const output = new URL("../design/review/", import.meta.url);
await mkdir(output, { recursive: true });
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setCacheEnabled(false);
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
const results = [];

async function visit(path, width) {
  console.log(`Checking ${path} at ${width}px`);
  await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
  const response = await page.goto(`${base}${path}`, { waitUntil: "domcontentloaded" });
  assert(response.ok(), `${path} returned ${response.status()}`);
  await page.waitForSelector("h1");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]') && document.querySelector('meta[name="description"]'));
  // Let font-dependent layout settle.
  await new Promise((resolve) => setTimeout(resolve, 250));
  const state = await page.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    h1: [...document.querySelectorAll("h1")].map((heading) => heading.textContent),
    main: document.querySelectorAll("main").length,
    title: document.title,
    canonicals: document.querySelectorAll('link[rel="canonical"]').length,
    descriptions: document.querySelectorAll('meta[name="description"]').length,
  }));
  assert(state.scrollWidth <= width, `${path} overflows at ${width}px: ${state.scrollWidth}`);
  assert.equal(state.h1.length, 1, `${path} must have one H1`);
  assert.equal(state.main, 1);
  assert.equal(state.canonicals, 1, `${path} must have one canonical`);
  assert.equal(state.descriptions, 1, `${path} must have one description`);
  const expectedCanonical = getPageSeo(path).canonical;
  assert.equal(await page.$eval('link[rel="canonical"]', (element) => element.href), new URL(expectedCanonical).href);
  results.push({ path, ...state });
}

try {
  for (const width of [320, 390, 540, 640, 768, 1024, 1440]) await visit("/", width);
  for (const path of ["/residence/", "/amenities/", "/layouts/", "/contact/", "/privacy-policy/", "/terms-and-conditions/"]) {
    for (const width of [320, 1440]) await visit(path, width);
  }

  await visit("/", 390);
  await page.click(".analytics-choice-actions button");
  console.log("Checking mobile navigation");
  await page.click('[aria-label="Open navigation"]');
  await page.waitForSelector('[role="dialog"]');
  assert(await page.evaluate(() => document.querySelector('[role="dialog"]').contains(document.activeElement)), "Menu must receive focus");
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    assert(await page.evaluate(() => document.querySelector('[role="dialog"]').contains(document.activeElement)), "Menu must contain keyboard focus");
  }
  await page.keyboard.press("Escape");
  await page.waitForSelector('[role="dialog"]', { hidden: true });
  await page.waitForFunction(() => document.activeElement.getAttribute("aria-label") === "Open navigation", { timeout: 3000 });
  await page.click('[aria-label="Open navigation"]');
  await page.screenshot({ path: new URL("mobile-menu-after.png", output).pathname });
  await page.click('[aria-label="Mobile navigation"] a[href="/layouts/"]');
  await page.waitForFunction(() => location.pathname === "/layouts/");
  await page.waitForSelector(".plan-options");
  assert.equal(await page.$('[role="dialog"]'), null, "Navigation must close after following a link");
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]')?.href === "https://aloharesidence.net/layouts/");

  console.log("Checking floor plan controls");
  await page.click('[aria-label="Four-Bedroom Penthouse"]');
  assert.equal(await page.$eval('.plan-description h2', (element) => element.textContent), "Four-Bedroom Penthouse");
  await page.click('[aria-label="Next floor plan"]');
  assert.equal(await page.$eval('.plan-description h2', (element) => element.textContent), "Two-Bedroom (Type A)");
  await page.focus('.plan-zoom');
  await page.keyboard.press("Enter");
  await page.waitForSelector('[role="dialog"]');
  await page.click('[role="dialog"] [aria-label="Next floor plan"]');
  assert.equal(await page.$eval('[role="dialog"] h2', (element) => element.textContent), "Two-Bedroom (Type B)");
  await page.screenshot({ path: new URL("floor-plan-mobile-after.png", output).pathname });
  await page.keyboard.press("Escape");
  await page.waitForSelector('[role="dialog"]', { hidden: true });
  await page.waitForFunction(() => document.querySelector(".plan-zoom") === document.activeElement, { timeout: 3000 });

  for (const width of [390, 1440]) {
    await visit("/", width);
    // Exercise native lazy loading before taking a full-page visual record.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 650) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 70));
      }
    });
    await page.evaluate(() => Promise.race([Promise.all([...document.images].map((image) => image.decode().catch(() => {}))), new Promise((resolve) => setTimeout(resolve, 10000))]));
    const broken = await page.evaluate(() => [...document.images].filter((image) => !image.naturalWidth).map((image) => image.currentSrc));
    assert.deepEqual(broken, [], "Homepage images must load");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: new URL(`home-${width}-after.png`, output).pathname, fullPage: true });
    await page.screenshot({ path: new URL(`home-${width}-first-screen.png`, output).pathname });
  }

  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await visit("/", 390);
  assert(await page.$eval('#home-title', (element) => getComputedStyle(element).opacity === "1"));
  console.log("Checking metadata during client-side navigation");
  for (const path of ["/privacy-policy/", "/terms-and-conditions/", "/residence/", "/amenities/", "/layouts/", "/contact/", "/"]) {
    await page.click(`footer a[href="${path}"]`);
    await page.waitForFunction((expected) => location.pathname === expected, {}, path);
    await page.waitForFunction((expected) => document.querySelector('link[rel="canonical"]')?.href === new URL(`https://aloharesidence.net${expected}`).href, {}, path);
    assert.equal(await page.$$eval('link[rel="canonical"]', (elements) => elements.length), 1);
  }
  await page.goto(`${base}/page-that-does-not-exist`, { waitUntil: "networkidle2" });
  await page.waitForFunction(() => document.querySelector('meta[name="robots"]')?.content === "noindex, follow");
  assert.equal(await page.$('link[rel="canonical"]'), null, "Unknown routes must not retain the homepage canonical");
  assert.equal(await page.$('script[type="application/ld+json"]'), null, "Unknown routes must not retain homepage structured data");
  assert.deepEqual(pageErrors, [], "No browser runtime errors");
  const report = { base, checkedLayouts: results.length, checks: ["No horizontal overflow", "One H1, canonical and description per page", "Mobile menu focus trap and Escape", "Mobile navigation routing", "Four floor-plan selections and wraparound", "Keyboard image enlargement and focus restoration", "Homepage photography loads", "Reduced-motion homepage visible", "Metadata updates during navigation", "Unknown routes clear stale metadata and use noindex", "No runtime errors"], results };
  await writeFile(new URL("verification.json", output), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ ...report, results: undefined }, null, 2));
} finally {
  await browser.close();
}
