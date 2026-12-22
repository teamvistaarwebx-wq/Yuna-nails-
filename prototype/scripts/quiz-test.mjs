#!/usr/bin/env node
// Quiz checks: every step fits on one screen (no scrolling) at 375 and 1440 px, the flow works, and the review
// notes hold (three shapes, three lengths, no "Squoval", Back/Next at the top, 4-column results on desktop).
// Usage: node scripts/quiz-test.mjs [baseUrl]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:5173';
const browser = await chromium.launch();
const results = [];
const errors = [];
const settle = (page) => page.waitForTimeout(200);
const check = (name, ok, extra = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !extra ? '' : `  (${extra})`}`);
for (const [w, h, label] of [[375, 812, 'phone 375'], [1440, 900, 'desktop 1440'], [390, 664, 'short phone 390x664']]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  for (const st of ['aesthetic', 'shape', 'length', 'size']) {
    await page.goto(`${base}/screen.html#/quiz?state=${st}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const m = await page.evaluate(() => {
      const r = (s) => document.querySelector(s)?.getBoundingClientRect();
      return { opts: r('#qopts')?.bottom, nav: r('#qnav')?.top, vh: innerHeight, over: document.documentElement.scrollWidth - innerWidth };
    });
    check(`${label} ${st}: fits on one screen`, m.opts <= m.vh, `options end at ${Math.round(m.opts)} of ${m.vh}`);
    check(`${label} ${st}: Back/Next at the top`, m.nav < 200, `nav at ${Math.round(m.nav)}`);
    check(`${label} ${st}: no sideways scroll`, m.over <= 0, `${m.over}px`);
  }
  await page.goto(`${base}/screen.html#/quiz`, { waitUntil: 'networkidle' });
  await page.locator('[data-action="quiz-next"]').click({ force: true }); await settle(page);
  check(`${label}: Next without a choice shows a note`, (await page.locator('.qnudge').count()) === 1);
  await page.locator('[data-value="bold"]').click(); await settle(page);
  check(`${label}: picking shows the check badge`, (await page.locator('.qopt.is-selected .qopt__check').count()) === 1);
  await page.locator('[data-action="quiz-next"]').click(); await settle(page);
  check(`${label}: three shapes, Oval included`, (await page.locator('#qopts .qopt').count()) === 3 && (await page.locator('[data-value="oval"]').count()) === 1);
  check(`${label}: no "Squoval" anywhere`, !(await page.evaluate(() => /squoval/i.test(document.body.innerText))));
  await page.locator('[data-value="oval"]').click(); await settle(page);
  await page.locator('[data-action="quiz-next"]').click(); await settle(page);
  const lengths = await page.locator('#qopts .qopt__title').allInnerTexts();
  check(`${label}: lengths are short, medium, long`, lengths.join(',') === 'Short,Medium,Long', lengths.join(','));
  await page.locator('[data-value="long"]').click(); await settle(page);
  await page.locator('[data-action="quiz-next"]').click(); await settle(page);
  await page.locator('[data-value="later"]').click(); await settle(page);
  await page.locator('[data-action="quiz-next"]').click(); await settle(page);
  await page.locator('#qgrid').waitFor();
  const cols = await page.evaluate(() => getComputedStyle(document.getElementById('qgrid')).gridTemplateColumns.split(' ').length);
  check(`${label}: results in ${w >= 990 ? 4 : 2} columns`, cols === (w >= 990 ? 4 : 2), `${cols} columns`);
  check(`${label}: results use the standard product card`, (await page.locator('#qgrid .card .card__quick').count()) >= 3);
  check(`${label}: answers summarised`, (await page.locator('.qchips li').allInnerTexts()).join('|') === 'Bold|Oval|Long|Size: to confirm');
  await page.locator('[data-action="quiz-back"]').click(); await settle(page);
  check(`${label}: Back from results returns to the last step`, (await page.locator('#qopts').count()) === 1);
  await page.close();
}
await browser.close();
console.log(results.join('\n'));
console.log(errors.length ? `Page errors:\n${errors.join('\n')}` : 'No page errors.');
