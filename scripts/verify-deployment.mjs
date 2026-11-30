import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { pageRegistry, site } from '../src/config/seo.js';

const manifest = JSON.parse(await readFile('design/review/release-manifest.json', 'utf8'));
const checks = [];
const redirects = [];
async function request(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
    } catch (error) {
      if (attempt === 1) throw new Error(`GET failed: ${url}`, { cause: error });
    }
  }
}
async function checkRedirect(source, target) {
  let url = source;
  const hops = [];
  for (let i = 0; i < 3; i++) {
    const response = await request(url);
    await response.arrayBuffer();
    if (response.status === 200) {
      assert.equal(url, target);
      assert(hops.length >= 1 && hops.length <= 2, `Unexpected redirect count: ${source}`);
      redirects.push({ source, target, hops });
      return;
    }
    assert.equal(response.status, 301, url);
    const next = response.headers.get('location');
    assert(next?.startsWith('https://'), 'Redirects must use HTTPS');
    hops.push(next);
    url = next;
  }
  assert.fail(`Redirect chain did not reach ${target}`);
}
// Verify public output bytes. Apache must keep .htaccess private.
const publicFiles = manifest.files.filter(({ path }) => path !== '.htaccess');
for (let start = 0; start < publicFiles.length; start += 8) {
  await Promise.all(publicFiles.slice(start, start + 8).map(async ({ path, sha256 }) => {
    const response = await request(`${site.origin}/${path}`);
    assert.equal(response.status, 200, path);
    const hash = createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex');
    assert.equal(hash, sha256, `Published bytes differ: ${path}`);
  }));
}
checks.push(`${publicFiles.length} public files match the reviewed release hashes`);
console.log(checks.at(-1));
for (const route of Object.keys(pageRegistry)) {
  const response = await request(site.origin + route);
  await response.arrayBuffer();
  assert.equal(response.status, 200, route);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'SAMEORIGIN');
  if (route !== '/') {
    for (const origin of [site.origin, 'http://www.aloharesidence.net']) {
      await checkRedirect(origin + route.slice(0, -1), site.origin + route);
    }
  }
}
for (const origin of ['http://aloharesidence.net', 'http://www.aloharesidence.net', 'https://www.aloharesidence.net']) {
  await checkRedirect(origin + '/', site.origin + '/');
}
checks.push('Seven canonical routes return 200; alternate URLs reach the canonical URL in at most two 301 redirects (cPanel forces HTTPS first)');
for (const path of ['/page-that-does-not-exist', '/images/missing.webp', '/llms.txt']) {
  const response = await request(site.origin + path);
  assert.equal(response.status, 404, path);
  const body = await response.text();
  assert(body.includes('noindex, follow'));
  assert(!body.includes('rel="canonical"'));
}
assert([403, 404].includes((await request(site.origin + '/.htaccess')).status));
checks.push('Unknown pages and assets return HTTP 404 with noindex; server configuration stays private');
const robots = await (await request(site.origin + '/robots.txt')).text();
assert(robots.includes(`Sitemap: ${site.origin}/sitemap.xml`));
checks.push('Robots file references the live sitemap');
await writeFile('design/review/deployment-verification.json', JSON.stringify({ date: '2026-11-30', origin: site.origin, archiveSha256: manifest.sha256, backup: '/home/aloharesidence/aloha-before-seo-2026-11-30.zip', checks, redirects }, null, 2));
console.log(JSON.stringify({ origin: site.origin, checks }, null, 2));
