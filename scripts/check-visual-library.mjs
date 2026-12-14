import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { chromium } from 'playwright';

const { assets } = JSON.parse(await fs.readFile('assets-raw/visual-library/manifest.json', 'utf8'));
const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3000';
const hashes = new Set();
for (const asset of assets) {
  const raw = await fs.readFile(`assets-raw/visual-library/${asset.file}.png`);
  const hash = createHash('sha256').update(raw).digest('hex');
  assert(!hashes.has(hash), `Duplicate artwork: ${asset.key}`);
  hashes.add(hash);
  for (const width of [480, 960, 1536]) {
    const file = `public/images/visual-library/${asset.file}-${width}.webp`;
    const info = await sharp(file).metadata();
    assert.equal(info.width, width, file);
    assert.equal(info.format, 'webp', file);
    assert((await fs.stat(file)).size < 300000, `Oversized asset: ${file}`);
  }
}
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const report = { originalImages: hashes.size, derivatives: assets.length * 3, pages: [], servicePreviews: [], mobileSources: [] };
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const seen = new Set();
async function inspect(route, expected) {
  const response = await page.goto(origin + route, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200, route);
  await page.evaluate(async () => {
    await Promise.all([...document.querySelectorAll('main img')].map(img => { img.loading = 'eager'; return img.decode(); }));
  });
  const scenes = await page.locator('main [data-scene]').evaluateAll(nodes => nodes.map(node => node.dataset.scene));
  assert.equal(new Set(scenes).size, scenes.length, `Repeated images within ${route}: ${scenes}`);
  for (const key of expected) assert(scenes.includes(key), `Missing ${key} on ${route}`);
  scenes.forEach(key => seen.add(key));
  report.pages.push({ route, distinctImages: scenes.length });
}
try {
  await inspect('/', assets.filter(asset => asset.category === 'section').map(asset => asset.key));
  for (const asset of assets.filter(asset => ['page', 'service', 'industry', 'article', 'concept'].includes(asset.category))) {
    const prefix = { service: 'services/', industry: 'industries/', article: 'insights/', concept: 'case-studies/', page: '' }[asset.category];
    await inspect('/' + prefix + asset.contentSlug, [asset.key]);
  }
  assert(assets.every(asset => seen.has(asset.key)), 'Every generated asset must be used on the website');
  await page.goto(origin, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Explore services', exact: true }).click();
  for (const asset of assets.filter(asset => asset.category === 'service')) {
    await page.locator(`#menu-Services a[href="/services/${asset.contentSlug}"]`).first().focus();
    const preview = page.locator('#menu-Services aside [data-scene]');
    await page.waitForFunction(key => document.querySelector('#menu-Services aside [data-scene]')?.dataset.scene === key, asset.key);
    await preview.locator('img').evaluate(img => img.decode());
    report.servicePreviews.push(asset.key);
  }
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await inspect('/', []);
  report.mobileSources = await page.locator('main [data-scene] img').evaluateAll(images => images.map(img => ({ source: img.currentSrc.split('/').at(-1), alt: img.alt })));
  assert(report.mobileSources.every(item => item.alt && !item.source.endsWith('-1536.webp')), 'Mobile should load smaller responsive images with useful alt text');
  assert.equal(errors.length, 0, errors.join('\n'));
} finally {
  await fs.mkdir('test-results/visual-library', { recursive: true });
  await fs.writeFile('test-results/visual-library/report.json', JSON.stringify({ ...report, errors }, null, 2));
  await browser.close();
}
console.log(JSON.stringify({ originalImages: report.originalImages, responsiveFiles: report.derivatives, verifiedPages: report.pages.length, uniqueServicePreviews: report.servicePreviews.length, homepageImages: report.pages[0].distinctImages, errors }, null, 2));
