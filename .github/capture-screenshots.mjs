/**
 * Regenerates .github/screenshots/*.jpg, the images the README shows.
 *
 * They are captured from https://preview.colorlib.com/theme/furn-shopify/, the demo that
 * runs this repository's own Liquid with a sample shop. Set FURN_PREVIEW to capture from
 * a local preview instead.
 *
 * Playwright is not a dependency of a Shopify theme, so point at an install elsewhere.
 * ESM will not import a bare directory, so give it the entry file, not the package folder:
 *
 *   PLAYWRIGHT_PATH="/path/to/node_modules/playwright/index.js" node .github/capture-screenshots.mjs
 *
 * Headless only. A headed Chrome steals focus from whoever is at the keyboard.
 */

import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'screenshots');
mkdirSync(out, { recursive: true });

const BASE = process.env.FURN_PREVIEW || 'https://preview.colorlib.com/theme/furn-shopify/';

const pw = await import(process.env.PLAYWRIGHT_PATH || 'playwright');
const { chromium } = pw.chromium ? pw : pw.default;

const browser = await chromium.launch({ headless: true });

/**
 * Waits for fonts and every lazy image in the viewport to actually have pixels.
 *
 * Two things to know about the waits in here:
 *  - `document.fonts.ready` resolves to a FontFaceSet, which Playwright cannot serialise
 *    back across the bridge — await it inside the page and return nothing.
 *  - every wait is raced against a deadline. One image that never resolves (a font CDN
 *    that hangs rather than 404s, say) would otherwise wedge the whole run silently,
 *    which is exactly what a `waitUntil: 'load'` here used to do.
 */
async function settle(page, budget = 6000) {
  await page.evaluate(async (ms) => {
    const deadline = (p) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
    await deadline(document.fonts?.ready ?? Promise.resolve());
    const pending = [...document.images].filter((i) => !i.complete);
    await deadline(Promise.all(
      pending.map((i) => new Promise((r) => { i.onload = i.onerror = r; })),
    ));
  }, budget);
  await page.waitForTimeout(400);
}

/** Scrolls the whole page so lazy-loaded images below the fold decode before a full-page shot. */
async function loadEverything(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await settle(page);
}

async function shot(name, { path = '', width = 1200, height = 750, dpr = 1, full = false, before } = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    reducedMotion: 'reduce', // freeze the reveal animations so nothing is caught mid-fade
  });
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded', timeout: 45_000 });
  await settle(page);
  if (full) await loadEverything(page);
  if (before) await before(page);
  await page.screenshot({ path: join(out, `${name}.jpg`), quality: 88, type: 'jpeg', fullPage: full });
  await ctx.close();
  console.log(`✓ ${name}.jpg`);
}

// Homepage, above the fold, in each style.
await shot('hero', { height: 800 });
await shot('style-moss', { path: '?preset=Furn%20Moss', height: 800 });
await shot('style-dusk', { path: '?preset=Furn%20Dusk', height: 800 });

// The whole homepage, for the collapsed <details> block in the README.
await shot('homepage-full', { full: true });

await shot('collection-page', { path: 'collections/living-room', height: 800 });
await shot('product-page', { path: 'products/shell-armchair', height: 800 });

await shot('materials', {
  height: 800,
  before: async (page) => {
    await page.locator('.materials').first().evaluate((el) => {
      const box = el.getBoundingClientRect();
      window.scrollTo(0, box.top + window.scrollY - (window.innerHeight - box.height) / 2);
    });
    await settle(page);
  },
});

// Cart drawer, with something in it: an empty drawer shows nothing worth showing.
await shot('cart-drawer', {
  path: 'collections/living-room',
  height: 800,
  before: async (page) => {
    await page.evaluate(async () => {
      for (const handle of ['flute-sofa', 'bend-dining-chair']) {
        const html = await (await fetch(new URL(`../products/${handle}`, location.href))).text();
        const id = html.match(/name="id"[^>]*value="(\d+)"/)[1];
        await fetch(new URL('../cart/add.js', location.href), {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id, quantity: 1 }),
        });
      }
    });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await settle(page);
    await page.locator('#CartIconBubble').click();
    await page.locator('#CartDrawer').waitFor({ state: 'visible' });
    await settle(page);
    await page.waitForTimeout(500); // let the slide-in finish
  },
});

// Phone, 400 CSS px at 2x so it is not soft next to the desktop shots. First screen only:
// a full-length phone strip is unreadable in a README.
await shot('mobile-view', { width: 400, height: 860, dpr: 2 });

await browser.close();
