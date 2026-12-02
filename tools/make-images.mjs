// Regenerates the social-share image (public/images/og-image.png) and the
// phone home-screen icon (public/apple-touch-icon.png).
// Run after adding/changing the logo or prices:   node tools/make-images.mjs
// Needs Playwright:  npm i -D playwright && npx playwright install chromium
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { site, money, lowestPrice } from '../src/config/site.js';

const root = process.cwd();
const logoPath = path.join(root, 'public', site.logo.header);
const logo = fs.existsSync(logoPath)
  ? `<img src="data:${logoPath.endsWith('.svg') ? 'image/svg+xml' : 'image/png'};base64,${fs.readFileSync(logoPath).toString('base64')}" style="height:90px">`
  : `<div class="wm"><b>VENTURE</b><span>ENVIRONMENTAL</span></div>`;

const fonts = `<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Inter:wght@600&display=swap" rel="stylesheet">`;
const og = `<!doctype html><html><head>${fonts}<style>
 body{margin:0;width:1200px;height:630px;background:#0B0B0B;color:#fff;font-family:Inter,sans-serif;position:relative;overflow:hidden}
 .bar{position:absolute;left:0;right:0;bottom:0;height:18px;background:#E6FF00}
 .wm{display:flex;flex-direction:column;font-family:'Barlow Condensed';line-height:.9}.wm b{font-size:64px}.wm span{color:#E6FF00;font-size:26px;letter-spacing:.25em}
 .wrap{position:absolute;inset:70px 80px 70px;display:flex;flex-direction:column;justify-content:space-between}
 .pk{width:90px;height:8px;background:#FF3D8B;margin-bottom:22px}
 h1{margin:0;font:800 92px/0.95 'Barlow Condensed';text-transform:uppercase}
 h1 em{font-style:normal;color:#E6FF00}
 p{margin:22px 0 0;font-size:30px;color:#cfcfcf}
</style></head><body><div class="wrap"><div>${logo}</div><div><div class="pk"></div>
<h1>15-yard dumpster rentals.<br><em>From ${money(lowestPrice)}.</em></h1>
<p>Carter, Love &amp; Murray counties · ${site.domain}</p></div></div><div class="bar"></div></body></html>`;

const icon = `<!doctype html><html><head>${fonts}<style>body{margin:0;width:180px;height:180px;background:#0B0B0B;display:grid;place-items:center}
 svg{width:120px}</style></head><body><svg viewBox="0 0 64 64"><path d="M14 14h10l8 26 8-26h10L37 50H27z" fill="#E6FF00"/></svg></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og, { waitUntil: 'networkidle' });
fs.mkdirSync(path.join(root, 'public/images'), { recursive: true });
await page.screenshot({ path: path.join(root, 'public/images/og-image.png') });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon, { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(root, 'public/apple-touch-icon.png') });
await browser.close();
console.log('Wrote public/images/og-image.png and public/apple-touch-icon.png');
