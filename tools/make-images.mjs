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
const logo = `data:image/svg+xml;base64,${b64(site.logo.file)}`;
const photo = `data:image/jpeg;base64,${b64(site.photo.file + '-1200.jpg')}`;

const fonts = `<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Inter:wght@600&display=swap" rel="stylesheet">`;
const og = `<!doctype html><html><head>${fonts}<style>
 body{margin:0;width:1200px;height:630px;background:#0B0B0B;color:#fff;font-family:Inter,sans-serif;display:grid;grid-template-columns:560px 640px;overflow:hidden}
 .text{padding:64px 56px;display:flex;flex-direction:column;justify-content:space-between;border-bottom:10px solid #FF3D8B}
 .photo{background:url(${photo}) center/cover}
 h1{margin:0;font:800 64px/1 'Barlow Condensed';text-transform:uppercase}
 p{margin:16px 0 0;font-size:26px;color:#cfcfcf}
</style></head><body><div class="text"><img src="${logo}" style="width:360px">
<div><h1>15-yard dumpster rentals</h1><p>${money(standardRental.price)} for ${standardRental.days} days · Southern Oklahoma</p></div></div>
<div class="photo"></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og, { waitUntil: 'networkidle' });
await page.screenshot({ path: path.join(root, 'public/images/og-image.png') });

// Share image for the waitlist page (no prices on it)
const black = `data:image/svg+xml;base64,${b64('/assets/logo/venture-logo-black.svg')}`;
const wl = `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@700&display=swap" rel="stylesheet"><style>
 body{margin:0;width:1200px;height:630px;background:#CCDB2C;color:#0C0D0C;font-family:Inter,sans-serif;display:grid;grid-template-columns:640px 560px;overflow:hidden}
 .t{padding:48px 0 0 60px}
 .s{display:inline-block;background:#E1257E;font:28px/1 'Archivo Black';text-transform:uppercase;padding:12px 18px;transform:rotate(-3deg);box-shadow:4px 4px 0 #0C0D0C;margin:28px 0 18px}
 .small{font:40px/1.05 'Archivo Black';text-transform:uppercase}
 .big{font:150px/1 'Archivo Black';text-transform:uppercase;text-shadow:12px 12px 0 #E1257E;margin:8px 0 14px}
 .p{background:url(${photo}) center/cover;border-left:8px solid #0C0D0C}
</style></head><body><div class="t"><img src="${black}" style="height:84px"><br><span class="s">First 25 only</span>
<div class="small">Join the waitlist and get</div><div class="big">$50 OFF</div><div class="small" style="font-size:32px">your first dumpster rental</div></div><div class="p"></div></body></html>`;
const page2 = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page2.setContent(wl, { waitUntil: 'networkidle' });
await page2.screenshot({ path: path.join(root, 'public/images/og-waitlist.png') });
console.log('Wrote public/images/og-waitlist.png');
await browser.close();
console.log('Wrote public/images/og-image.png');
