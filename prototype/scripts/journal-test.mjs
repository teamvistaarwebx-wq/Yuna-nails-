#!/usr/bin/env node
// Click test for the Journal (blog) index and story pages, through the shell.
// Usage: node scripts/journal-test.mjs [baseUrl]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:5173';
const browser = await chromium.launch();
const results = [];
const errors = [];
const check = (name, ok) => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
for (const [w, h, label] of [[1280, 900, 'desktop shell'], [390, 844, 'phone width']]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  await page.addInitScript(() => { try { localStorage.setItem('yuna-proto-prefs', JSON.stringify({ device: 'desktop', mode: 'styled', notes: false })); } catch (e) {} });
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  await page.locator('a.card[href="#/journal"]').click();
  const f = page.frameLocator('#frame');
  await f.locator('#jhero').waitFor();
  check(`${label}: screen map opens the Journal`, true);
  check(`${label}: featured story shows`, (await f.locator('#featured').count()) === 1);
  check(`${label}: four real stories in all`, (await f.locator('.jcard').count()) + (await f.locator('#featured').count()) === 4);
  await f.locator('#jtabs [data-cat="shades"]').click();
  await page.waitForTimeout(150);
  check(`${label}: a category tab filters to its stories`, (await f.locator('.jcard').count()) === 1 && (await page.locator('#stateSel').inputValue()) === 'category');
  await f.locator('#jtabs [data-cat="all"]').click();
  await f.locator('#jsub-email').fill('test@example.com');
  await f.locator('.jsub .btn').click();
  await page.waitForTimeout(150);
  check(`${label}: subscribing confirms inline`, (await f.locator('.jsub__ok').count()) === 1);
  await f.locator('#featured .btn').click();
  await f.locator('#story-body').waitFor();
  check(`${label}: featured story opens the full story`, (await f.locator('.story__section').count()) === 4);
  check(`${label}: hidden phrases are tagged, not guessed`, (await f.locator('#go-further mark.confirm').count()) === 2);
  if (w < 990) {
    await f.locator('.toc__toggle').click();
    await page.waitForTimeout(150);
    check(`${label}: contents opens on phones`, (await page.locator('#stateSel').inputValue()) === 'toc-open');
  }
  await f.locator('.toc__link[data-id="not-skipping"]').click();
  await page.waitForTimeout(900);
  check(`${label}: contents jumps to the section`, await f.locator('#not-skipping').evaluate((el) => Math.abs(el.getBoundingClientRect().top) < 300));
  check(`${label}: reading progress moves`, await f.locator('#read-progress').evaluate((el) => el.style.transform !== 'scaleX(0)'));
  if (w >= 990) check(`${label}: contents highlights the section in view`, (await f.locator('.toc__link.is-current').count()) === 1);
  await f.locator('.share__btn').last().click();
  await page.locator('.toast').waitFor({ timeout: 2000 });
  check(`${label}: share shows a toast`, true);
  await f.locator('#more .jcard').first().locator('.jcard__title a').click();
  await page.waitForTimeout(250);
  check(`${label}: a story without text yet opens its placeholder`, (await page.locator('#stateSel').inputValue()) === 'placeholder');
  await f.locator('#story-banner .btn').click();
  await f.locator('#grid').waitFor();
  check(`${label}: banner goes to the shop`, true);
  await page.close();
}
await browser.close();
console.log(results.join('\n'));
console.log(errors.length ? `Page errors:\n${errors.join('\n')}` : 'No page errors.');
