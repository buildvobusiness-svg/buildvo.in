import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3000';
const directory = 'test-results/golden-hour';
await fs.mkdir(directory, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const report = { viewports: [], accessibility: [], routes: [], interactions: [], runtimeErrors: [] };
const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 1100 } });
await context.addInitScript(() => localStorage.setItem('buildvo-consent-v1', 'rejected'));
const page = await context.newPage();
page.on('pageerror', error => report.runtimeErrors.push(error.message));

try {
  await page.goto(`${origin}/design-preview`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.getByRole('button', { name: 'Dark mode', exact: true }).last().click();
    for (const route of ['/design-preview', '/']) {
      await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
      for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: width < 768 ? 844 : 1100 });
        await page.evaluate(() => scrollTo(0, 0));
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        if (route === '/design-preview') {
          assert.equal(await page.locator('.foundation-material').evaluate(el => getComputedStyle(el).borderRadius), width < 768 ? '28px' : '40px');
          assert.notEqual(await page.locator('.glass').first().evaluate(el => getComputedStyle(el).backdropFilter), 'none');
        }
        const metrics = await page.evaluate(() => ({ width: innerWidth, contentWidth: document.documentElement.scrollWidth, overflow: document.documentElement.scrollWidth > innerWidth }));
        report.viewports.push({ route, theme, ...metrics });
        if ([390, 1440].includes(width)) {
          await page.screenshot({ path: `${directory}/${route === '/' ? 'home' : 'foundations'}-${theme}-${width}.png`, fullPage: route !== '/', style: 'nextjs-portal { display: none; }' });
          let axe = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']);
          axe = route === '/' ? axe.include('.header').include('.hero').include('.footer') : axe.include('.foundation-preview');
          const scan = await axe.analyze();
          report.accessibility.push({ route, theme, width, violations: scan.violations.map(item => ({ id: item.id, impact: item.impact, nodes: item.nodes.map(node => ({ target: node.target, summary: node.failureSummary })) })) });
        }
      }
    }
    for (const route of ['/services/custom-crm-development', '/industries/real-estate', '/contact', '/company', '/process', '/case-studies', '/insights']) {
      const response = await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
      report.routes.push({ theme, route, status: response.status(), h1s: await page.locator('h1').count(), themeApplied: await page.locator('html').getAttribute('data-theme') });
    }
    await page.goto(`${origin}/design-preview`, { waitUntil: 'networkidle' });
  }
  report.interactions.push('Light is the default; theme persists across page reloads and navigation.');
  await page.getByRole('button', { name: 'Dark mode', exact: true }).last().focus();
  await page.keyboard.press('Space');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  report.interactions.push('Keyboard theme control and pressed state.');
  await page.evaluate(() => localStorage.setItem('buildvo-theme', 'invalid'));
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  report.interactions.push('Invalid stored preference falls back to light.');
  const plain = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plainPage = await plain.newPage();
  await plainPage.goto(origin);
  assert.equal(await plainPage.locator('h1').isVisible(), true);
  await plain.close();
  report.interactions.push('Homepage remains readable without JavaScript.');
} finally {
  await fs.writeFile(`${directory}/foundations-report.json`, JSON.stringify(report, null, 2));
  await browser.close();
}

const failures = {
  overflow: report.viewports.filter(row => row.overflow),
  accessibility: report.accessibility.filter(row => row.violations.length),
  routes: report.routes.filter(row => row.status !== 200 || row.h1s !== 1 || row.themeApplied !== row.theme),
  runtimeErrors: report.runtimeErrors,
};
console.log(JSON.stringify({ viewportChecks: report.viewports.length, routeChecks: report.routes.length, interactions: report.interactions, failures }, null, 2));
if (Object.values(failures).some(list => list.length)) process.exitCode = 1;
