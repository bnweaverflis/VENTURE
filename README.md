# RentVenture.com: Venture Environmental website

A fast, static website for Venture Environmental's roll-off dumpster rentals, built with [Astro](https://astro.build). There's no database and no server to maintain: the site is plain HTML files that Netlify or Vercel hosts for free.

---

## Where things are

| You want to change… | Edit this file |
|---|---|
| **Prices, fees, phone, email, towns, zones, pre-launch switch, form endpoint, logo file names** | `src/config/site.js` |
| The text on each town page (Ardmore, Davis…) | `src/config/towns.js` |
| FAQ questions and answers | `src/config/faq.js` |
| Words on a specific page | `src/pages/<page>.astro` (e.g. `pricing.astro`) |
| Colors and fonts | top of `src/styles/global.css` |
| Logo images | put files in `public/assets/logo/` |

Almost everything you'll change day to day is in **`src/config/site.js`**. Every page reads prices and contact details from there, so you change a number once and it updates everywhere: Pricing, Book estimate, FAQ, town pages, terms, Google data.

---

## 1. Run it on your computer

You need **Node.js 20 or newer** ([download the LTS version](https://nodejs.org)).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:4321. The page reloads by itself when you save a file. Press `Ctrl+C` to stop.

To build the final site (into the `dist/` folder) and preview it:

```bash
npm run build
```

```bash
npm run preview
```

---

## 2. Change prices, phone, email or towns

Open `src/config/site.js`. Each setting has a comment above it. Examples:

```js
phone: '580-555-1234',          // shows everywhere; tap-to-call works automatically
email: 'office@rentventure.com',

rentals: [
  { id: '7day', label: '7 days', days: 7, price: 350, tonsIncluded: 2, standard: true },
  ...
],

fees: {
  extraDay: 10,
  overweightPerTon: 65,
  zone2: 50,
  ...
},
```

Rules of thumb:
- Text goes in quotes; numbers don't (`price: 350`, not `price: '$350'`).
- Keep the commas at the ends of lines.
- Don't change the `id:` values of rentals (the booking form uses them).

**Towns:** each town has a `zone` (1 = base price, 2 = base + `fees.zone2`). `page: true` creates a page at `/service-area/<slug>/`. If you add a new town with `page: true`, also add its text to `src/config/towns.js` (copy an existing block), and the sitemap updates automatically.

> The phone number is still the placeholder `580-XXX-XXXX`. While it is, it's left out of the Google business data. Once you set a real number, it's included automatically.

---

## 3. Logo, photo and icons

**Logo** (`public/assets/logo/`):
- `venture-logo-original.jpg` is the original file, kept unchanged.
- `logo-on-dark.*` is the same logo with the white background removed and "ENVIRONMENTAL" in white, matching the dumpster wrap. The site uses this one.
- `logo-on-light.*` is the same logo with the white background removed and original colors, for white backgrounds.

**Photo** (`public/images/`): `dumpster-640/960/1200` in `.webp` and `.jpg` (the browser picks the right size), plus `dumpster-original.jpg`. To swap in a new photo, replace those files using the same names and widths, and update `photo` (width, height, alt text) in `src/config/site.js`.

**Share image:** `public/images/og-image.png` is what shows when someone texts or posts a link. After changing the photo or logo, rebuild it:
```bash
node tools/make-images.mjs
```
(This needs Playwright. If it says it's missing, first run `npm i -D playwright` and then `npx playwright install chromium`.)

**Icons:** `favicon-48.png`, `apple-touch-icon.png` and `icon-512.png` are the full logo centered on black. If you get a square version of the logo (just the V, or the pelican), replace these three files with it at the same sizes.

## 4. Connect the forms (Formspree)

The booking form, waitlist form and contractor form all send to one address.

1. Create a free account at https://formspree.io and click **New Form**. Set it to send to your business email.
2. Copy the form's endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. Paste it into `src/config/site.js`:
   ```js
   formEndpoint: 'https://formspree.io/f/abcdwxyz',
   ```
4. Deploy, then send yourself a test from each form. Formspree asks you to confirm the first submission by email.

Each submission includes a `form` field (`booking`, `waitlist` or `contractor`) and a subject line, so you can tell them apart. Booking requests also include the price estimate the customer saw.

Until an endpoint is set, the forms show "Online requests aren't connected yet. Please call us at…". When you run the site locally, a yellow "Setup needed" note also appears; it never shows on the live site.

**Spam:** each form has a hidden `_gotcha` trap field that Formspree uses. You can turn on reCAPTCHA in Formspree's settings if needed.

**Later, online booking/payment:** see the `TODO` comment at the top of `src/pages/book.astro`. That's where a scheduling or payment tool's embed would replace the request form.

---

## 5. Pre-launch mode (waitlist) on/off

In `src/config/site.js`:

```js
prelaunch: true,   // Book page = waitlist ("Launching February 2027, reserve your spot")
prelaunch: false,  // Book page = full booking request form with live price estimate
```

With `prelaunch: true`, the menu, buttons and phone bar say "Join waitlist"/"Reserve your spot", and the home page shows the launch badge and the $50-off offer. Set it to `false` on launch day and redeploy; nothing else needs to change.

---

## 6. Rental terms (draft)

`/rental-terms/` is marked **DRAFT: for legal review**. Items still to decide are highlighted in pink (`<mark class="tbd">` in `src/pages/rental-terms.astro`). While `termsDraft: true` (in `site.js`), the page shows the draft banner, is hidden from Google (`noindex`) and is left out of the sitemap. After an attorney has reviewed it, fill in or remove the highlighted items and set `termsDraft: false`.

---

## 7. Reviews

The home page has an empty **Reviews** section on purpose. Instructions for adding real Google reviews are in a comment in `src/pages/index.astro` (search for `REVIEWS`). Only paste real reviews, word for word.

---

## 8. Put it online

The code needs to be in a GitHub repository first (free at https://github.com). If it isn't already:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "RentVenture.com site"
```

Then create an empty repository on GitHub and follow its "push an existing repository" instructions.

### Option A: Netlify

1. Sign in at https://app.netlify.com, then go to **Add new site** → **Import an existing project** → **GitHub**, and pick the repository.
2. The build settings fill in from `netlify.toml` (build command `npm run build`, publish directory `dist`). Click **Deploy**.
3. You'll get a temporary address like `something.netlify.app`. Check the site there.
4. **Custom domain:** go to **Site configuration** → **Domain management** → **Add a domain**, enter `rentventure.com`, and also add `www.rentventure.com`.
5. At the company where you bought RentVenture.com (GoDaddy, Namecheap, etc.), either:
   - **Easiest:** switch the domain's nameservers to the four Netlify nameservers it shows you, **or**
   - add the DNS records Netlify lists (an `A` record for `@` pointing to Netlify's load-balancer IP, and a `CNAME` for `www` pointing to your `.netlify.app` address).
6. Wait for DNS to update (minutes to a few hours). Netlify adds the free HTTPS certificate automatically. Set `rentventure.com` as the **primary domain**.

### Option B: Vercel

1. Sign in at https://vercel.com, click **Add New…** → **Project**, then import the GitHub repository.
2. Vercel detects Astro (settings are also in `vercel.json`). Click **Deploy**.
3. Go to **Project** → **Settings** → **Domains** and add `rentventure.com` and `www.rentventure.com`.
4. At your domain registrar, add the records Vercel shows: an `A` record for `@` (Vercel's IP), and a `CNAME` for `www` → `cname.vercel-dns.com`. Or switch the nameservers to Vercel's.
5. HTTPS is automatic once DNS resolves.

**After that, every change is: edit the file → commit → push.** Netlify or Vercel rebuilds and publishes in about a minute.

### After launch: Google

- Add the site in [Google Search Console](https://search.google.com/search-console) and submit `https://rentventure.com/sitemap.xml`.
- Set up your [Google Business Profile](https://business.google.com) as a service-area business (Carter, Love and Murray counties) using the same name, phone and website.
- Check the business data with the [Rich Results Test](https://search.google.com/test/rich-results).

---

## What's built in

- **Pages:** Home, Pricing, Book (booking request or waitlist), Contractors, Service Area plus 7 town pages, FAQ, Rental Terms, 404.
- **Phones first:** a sticky Call/Book bar on small screens, large tap targets, and 16px form text so iPhones don't zoom in.
- **Accessibility:** labeled fields, keyboard navigation with a visible focus ring, a skip link, and neon yellow used only on black (yellow on white fails contrast).
- **SEO:** a title and description on every page, LocalBusiness structured data with the service area, FAQ and breadcrumb data, `sitemap.xml`, `robots.txt`, and an Open Graph share image.
- **Speed:** static HTML, no frameworks in the browser, fonts loaded without blocking the page.

## Project layout

```
src/
  config/      site.js (settings), towns.js, faq.js   <- the files you'll edit
  pages/       one file per page; service-area/[town].astro builds every town page
  components/  header, footer, phone bar, logo, dumpster diagram, etc.
  layouts/     Base.astro: shared <head>, SEO tags, structured data
  scripts/     forms.js: form sending + live price estimate
  styles/      global.css: colors, fonts, buttons, forms
public/        files served as-is (logo, photo, icons, share image)
tools/         make-images.mjs: regenerates the share image
```
