import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const context = await browser.newContext({ reducedMotion: 'reduce' });
await context.addInitScript(() => localStorage.setItem('buildvo-consent', JSON.stringify({ analytics: false })));
const page = await context.newPage();
const report = { layouts: [], accessibility: [], interactions: [], runtimeErrors: [] };
page.on('pageerror', error => report.runtimeErrors.push(error.message));
await fs.mkdir('test-results/visual-refresh', { recursive: true });
try {
  for (const theme of ['light', 'dark']) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const route of ['/', '/services', '/company', '/process', '/industries', '/contact', '/careers', '/insights', '/services/ai-integration-automation', '/industries/real-estate', '/insights/add-ai-to-your-crm']) {
        const response = await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
        assert.equal(response.status(), 200, route);
        await page.evaluate(value => { document.documentElement.dataset.theme = value; localStorage.setItem('buildvo-theme', value); }, theme);
        await page.getByRole('button', { name: 'Essential only', exact: true }).click({ timeout: 500 }).catch(() => {});
        await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.querySelectorAll('main img')].map(img => { img.loading = 'eager'; return img.decode().catch(() => {}); })); });
        const result = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth + 1, brokenImages: [...document.querySelectorAll('main img')].filter(img => !img.complete || !img.naturalWidth).map(img => img.getAttribute('src')), h1s: document.querySelectorAll('h1').length }));
        report.layouts.push({ theme, width, route, ...result });
        if (route === '/') {
          await page.locator('[data-home-hero]').screenshot({ path: `test-results/visual-refresh/home-${theme}-${width}.png` });
          const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
          report.accessibility.push({ theme, width, violations: axe.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => ({ target: node.target, summary: node.failureSummary })) })) });
          if (theme === 'light') await page.screenshot({ path: `test-results/visual-refresh/home-full-${width}.png`, fullPage: true });
        }
        if (theme === 'light' && width === 1440 && ['/services','/company','/process'].includes(route)) await page.screenshot({ path: `test-results/visual-refresh/${route.slice(1)}-desktop.png` });
      }
    }
  }
  await page.goto(`${origin}/services/custom-crm-development`, { waitUntil: 'networkidle' });
  const first = page.locator('.capability-disclosure').first();
  await first.locator('summary').focus();
  await page.keyboard.press('Enter');
  assert.equal(await first.getAttribute('open'), '');
  assert.equal(await first.locator('p').isVisible(), true);
  await page.keyboard.press('Enter');
  assert.equal(await first.getAttribute('open'), null);
  report.interactions.push('Capability details open and close with the keyboard');
  await page.goto(`${origin}/services#automate`);
  assert.equal(await page.locator('#automate h2').textContent(), 'Automate.');
  report.interactions.push('Homepage discipline links resolve to the matching service group');
} finally {
  await fs.writeFile('test-results/visual-refresh/report.json', JSON.stringify(report, null, 2));
  await browser.close();
}
const failures = report.layouts.filter(item => item.overflow || item.brokenImages.length || item.h1s !== 1);
const accessibility = report.accessibility.filter(item => item.violations.length);
console.log(JSON.stringify({ layouts: report.layouts.length, failures, accessibility, interactions: report.interactions, runtimeErrors: report.runtimeErrors }, null, 2));
if (failures.length || accessibility.length || report.runtimeErrors.length) process.exitCode = 1;
