// Regenerates the social-share image (public/images/og-image.png): the
// picture that shows when someone shares the site in a text or on Facebook.
// It uses the dumpster photo and the logo. Run after changing either:
//   node tools/make-images.mjs
// Needs Playwright:  npm i -D playwright && npx playwright install chromium
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { site, money, standardRental } from '../src/config/site.js';

const root = process.cwd();
const b64 = (p) => fs.readFileSync(path.join(root, 'public', p)).toString('base64');
const logo = `data:image/png;base64,${b64(site.logo.onDark + '.png')}`;
const photo = `data:image/jpeg;base64,${b64(site.photo.file + '-1200.jpg')}`;

const fonts = `<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Inter:wght@600&display=swap" rel="stylesheet">`;
const og = `<!doctype html><html><head>${fonts}<style>
 body{margin:0;width:1200px;height:630px;background:#0B0B0B;color:#fff;font-family:Inter,sans-serif;display:grid;grid-template-columns:560px 640px;overflow:hidden}
 .text{padding:64px 56px;display:flex;flex-direction:column;justify-content:space-between;border-bottom:10px solid #E6FF00}
 .photo{background:url(${photo}) center/cover}
 h1{margin:0;font:800 64px/1 'Barlow Condensed';text-transform:uppercase}
 p{margin:16px 0 0;font-size:26px;color:#cfcfcf}
</style></head><body><div class="text"><img src="${logo}" style="width:360px">
<div><h1>15-yard dumpster rentals</h1><p>${money(standardRental.price)} for ${standardRental.days} days · Carter, Love &amp; Murray counties</p></div></div>
<div class="photo"></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og, { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(root, 'public/images/og-image.png') });
await browser.close();
console.log('Wrote public/images/og-image.png');
