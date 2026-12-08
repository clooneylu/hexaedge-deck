// Export deck.pdf: one 1600x900 page per slide, rendered from index.html?print (final states, no animation).
// Slide 4 (Customer A) exports four keyframes: persona, today's page, the flip, the sales chart.
// Also writes grid-view thumbnails to assets/thumbs/.
//
//   npm install            (once: installs Playwright)
//   npx playwright install chromium   (once, if no browser is cached)
//   node export_pdf.mjs              (add --offline to block every non-file request and report it)
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const offline = process.argv.includes('--offline');
const url = pathToFileURL(path.join(here, 'index.html')).href + '?print&pdf';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
const blocked = [], errors = [];
if (offline) {
  await page.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('file:') || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    blocked.push(u); return r.abort();
  });
}
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); });

await page.goto(url);
await page.waitForFunction(() => window.__deckReady === true, null, { timeout: 90000 });
const info = await page.evaluate(() => ({
  pages: document.querySelectorAll('.ppage').length,
  fonts: ['700 50px Sora', '400 24px "DM Sans"', '700 24px "DM Sans"'].map(f => [f, document.fonts.check(f)]),
  libs: { gsap: !!window.gsap, Flip: !!window.Flip, echarts: !!window.echarts }
}));

await page.emulateMedia({ media: 'screen' });
const out = path.join(here, 'deck.pdf');
await page.pdf({ path: out, width: '1600px', height: '900px', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });

// thumbnails for the G overview
const tdir = path.join(here, 'assets', 'thumbs');
fs.mkdirSync(tdir, { recursive: true });
for (const el of await page.$$('.ppage[data-thumb="1"]')) {
  const n = String(await el.getAttribute('data-slide')).padStart(2, '0');
  await el.screenshot({ path: path.join(tdir, `slide-${n}.jpg`), type: 'jpeg', quality: 60 });
}
await browser.close();

console.log(`deck.pdf written: ${info.pages} pages (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);
console.log('fonts loaded:', info.fonts.map(([f, ok]) => `${f}=${ok}`).join(', '));
console.log('libraries:', JSON.stringify(info.libs));
if (offline) console.log(blocked.length ? 'blocked network requests:\n  ' + blocked.join('\n  ') : 'offline check: no network requests were made');
if (errors.length) console.log('page errors:\n  ' + errors.join('\n  '));
