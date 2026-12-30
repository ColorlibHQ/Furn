/**
 * Generates .github/social-preview.png — the image GitHub shows when this repo is
 * shared on social, in chat and in search previews.
 *
 * A bare photo is pretty but says nothing: a reader seeing it in a feed cannot tell it is a
 * Shopify theme, or free. So the card puts the name, the platform and the facts beside a
 * room, which is what the theme itself opens with.
 *
 * 1280x640 at deviceScaleFactor 1. Do not render at 2x: GitHub caps the upload at 1MB
 * and the extra pixels buy nothing at this display size.
 *
 * There is no API for uploading it. Settings -> General -> Social preview, in a browser.
 *
 * Playwright is not a dependency of a Shopify theme, so point at an install elsewhere.
 * ESM will not import a bare directory — give it the entry file, not the package folder:
 *
 *   PLAYWRIGHT_PATH="/path/to/node_modules/playwright/index.js" node .github/social-preview.mjs
 */

import { writeFileSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pw = await import(process.env.PLAYWRIGHT_PATH || 'playwright');
const { chromium } = pw.chromium ? pw : pw.default;

// The photo from the demo's room hero, by itself: a crop of the screenshot would bring the
// storefront's own text panel with it. Credited at /pages/credits in the demo.
const ROOM = 'https://images.unsplash.com/photo-1693578616322-c8abe6c7393d?w=1500&q=85&fm=jpg';

// Furn's own tokens, so the card cannot drift from the theme it is advertising.
const CORAL = '#ff8f6b';
const NAVY = '#1b2050';

const html = `<!doctype html><meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1280px; height: 640px; overflow: hidden;
         font-family: 'DM Sans', -apple-system, "Helvetica Neue", Arial, sans-serif; }
  .card { position: relative; width: 1280px; height: 640px; background: ${NAVY};
          display: grid; grid-template-columns: 730px 550px; }
  .body { padding: 74px 56px 62px 76px; display: flex; flex-direction: column; }
  .shot { position: relative; background: url(${ROOM}) 96% 60% / auto 118% no-repeat; }
  /* Feathers the seam so the crop does not read as a pasted rectangle. */
  .shot::before { content: ''; position: absolute; inset: 0;
                  background: linear-gradient(90deg, ${NAVY} 0%, rgba(27,32,80,.55) 12%, rgba(27,32,80,0) 34%); }
  .kicker { font-size: 26px; color: ${CORAL}; font-weight: 600; }
  h1 { font-family: 'Bricolage Grotesque', sans-serif; font-size: 150px; line-height: .95; font-weight: 700;
       color: #fff; letter-spacing: -.03em; margin-top: 18px; }
  p { font-size: 27px; line-height: 1.38; color: rgba(255,255,255,.82);
      margin-top: 26px; }
  .chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; }
  .chip { font-size: 17px; font-weight: 400; color: rgba(255,255,255,.9); white-space: nowrap;
          border: 1px solid rgba(255,255,255,.3); border-radius: 999px; padding: 8px 18px; }
  .chip--on { background: ${CORAL}; border-color: ${CORAL}; color: ${NAVY}; font-weight: 600; }
  .by { position: absolute; right: 46px; bottom: 40px; font-size: 17px;
        color: rgba(255,255,255,.85);
        text-shadow: 0 1px 12px rgba(0,0,0,.85); }
</style>
<div class="card">
  <div class="body">
    <div class="kicker">Free Shopify theme</div>
    <h1>Furn</h1>
    <p>For furniture, homeware and interiors stores. Rooms first, with sizes drawn to scale.</p>
    <div class="chips">
      <span class="chip chip--on">Free</span>
      <span class="chip">Three styles</span>
      <span class="chip">Ajax cart</span>
      <span class="chip">Theme blocks</span>
    </div>
  </div>
  <div class="shot"><div class="by">Colorlib</div></div>
</div>`;

const tmp = join(here, '.social-preview.tmp.html');
writeFileSync(tmp, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
await page.goto('file://' + tmp, { waitUntil: 'load' });
// Resolves to a FontFaceSet, which cannot cross the bridge — await it inside the page.
await page.evaluate(async () => { await document.fonts.ready; });
await page.waitForTimeout(400);
await page.screenshot({ path: join(here, 'social-preview.png') });
await browser.close();
unlinkSync(tmp);

console.log('wrote .github/social-preview.png (1280x640)');
