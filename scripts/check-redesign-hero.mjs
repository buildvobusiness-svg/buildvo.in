import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const results = { viewports: [], accessibility: [], interactions: [], runtimeErrors: [] };
await fs.mkdir('test-results/redesign', { recursive: true });

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1240 }, reducedMotion: 'reduce' });
  await context.addInitScript(() => localStorage.setItem('buildvo-consent-v1', 'rejected'));
  const page = await context.newPage();
  page.on('pageerror', error => results.runtimeErrors.push(error.message));
  const response = await page.goto(origin, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator('.hero');
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await hero.locator('tbody tr').count(), 6);
  await hero.getByText('$96,000', { exact: true }).waitFor();

  await hero.getByRole('button', { name: /Brackenfield Estates/ }).click();
  await hero.getByRole('complementary', { name: 'Selected opportunity' }).getByText('Elliot Brooks', { exact: true }).waitFor();
  await hero.getByRole('combobox', { name: 'Filter demo by owner' }).selectOption('Maya');
  assert.equal(await hero.locator('tbody tr').count(), 3);
  await hero.getByText('$62,800', { exact: true }).waitFor();
  await hero.getByRole('complementary', { name: 'Selected opportunity' }).getByText('Rhea Kapoor', { exact: true }).waitFor();
  await hero.getByRole('combobox', { name: 'Filter demo by owner' }).selectOption('All owners');
  await hero.getByRole('textbox', { name: 'Search demo records' }).fill('Brackenfield');
  assert.equal(await hero.locator('tbody tr').count(), 1);
  await hero.getByRole('tab', { name: 'Contacts', exact: true }).click();
  await hero.getByText('Elliot Brooks', { exact: true }).waitFor();
  await hero.getByRole('textbox', { name: 'Search demo records' }).fill('No matching company');
  await hero.getByText('No demo records match those filters.').waitFor();
  await hero.getByRole('button', { name: 'Clear filters' }).click();
  assert.equal(await hero.locator('tbody tr').count(), 6);
  await hero.getByRole('tab', { name: 'Reports', exact: true }).click();
  for (const value of ['$19,800', '$37,400', '$38,800']) await hero.getByText(value, { exact: true }).waitFor();
  await hero.getByRole('tab', { name: 'Reports', exact: true }).focus();
  await page.keyboard.press('Home');
  assert.equal(await hero.getByRole('tab', { name: 'Pipeline', exact: true }).getAttribute('aria-selected'), 'true');
  results.interactions.push('Derived totals, owner and search filters, empty-state recovery, record details, contact view, stage reports, keyboard tabs');

  await page.getByRole('button', { name: 'Services', exact: true }).click();
  assert.equal(await page.locator('#menu-Services .mega-links a').count(), 15);
  const menuAxe = await new AxeBuilder({ page }).include('.header').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  results.accessibility.push({ scope: 'Open desktop navigation', violations: menuAxe.violations });
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#menu-Services').count(), 0);
  assert.equal(await page.locator('#nav-Services').evaluate(el => el === document.activeElement), true);
  results.interactions.push('All 15 service links, desktop Escape and focus return');

  await page.reload({ waitUntil: 'networkidle' });
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1240 });
    await page.evaluate(() => scrollTo(0, 0));
    const metrics = await page.evaluate(() => ({
      width: innerWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
      smallTargets: [...document.querySelectorAll('.hero a, .hero button, .hero input, .hero select, .header a, .header button, .footer a, .footer button')].filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
      }).map(el => ({ text: el.textContent?.trim() || el.getAttribute('aria-label'), width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })),
    }));
    results.viewports.push(metrics);
    if (width === 1440 || width === 390) {
      await page.screenshot({ path: `test-results/redesign/03-hero-${width}.png`, style: 'nextjs-portal { display: none; }' });
      if (width === 390) await hero.screenshot({ path: 'test-results/redesign/03-hero-mobile.png', style: 'nextjs-portal { display: none; }' });
      const axe = await new AxeBuilder({ page }).include('.hero').include('.header').include('.footer').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      results.accessibility.push({ scope: `Hero, header, footer at ${width}px`, violations: axe.violations });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('dialog', { name: 'Navigation' }).waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog', { name: 'Navigation' }).isVisible(), false);
  results.interactions.push('Mobile modal navigation and Escape');

  await page.goto(`${origin}/contact?intent=crm`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.querySelector('#field-service')?.value === 'custom-crm-development');
  await page.getByRole('button', { name: 'Prepare your project brief' }).click();
  await page.locator('#error-name').waitFor();
  await page.locator('#field-name').fill('Preview Test');
  await page.locator('#field-email').fill('preview@example.com');
  await page.locator('#field-description').fill('Checking the local contact form and its email draft after the visual redesign.');
  await page.locator('#field-consent').check();
  await page.getByRole('button', { name: 'Prepare your project brief' }).click();
  await page.getByRole('link', { name: 'Open email draft' }).waitFor();
  results.interactions.push('Contact intent, inline validation and email draft; no message sent');
  assert.equal(results.runtimeErrors.length, 0);
  assert.equal(results.viewports.some(item => item.overflow || item.smallTargets.length), false);
  assert.equal(results.accessibility.some(item => item.violations.length), false);
} finally {
  await fs.writeFile('test-results/redesign/hero-check.json', JSON.stringify(results, null, 2));
  await browser.close();
}

console.log(JSON.stringify({ ...results, accessibility: results.accessibility.map(item => ({ scope: item.scope, violations: item.violations.length })) }, null, 2));
