// =====================================================================
//  VENTURE ENVIRONMENTAL — SITE SETTINGS
//  ---------------------------------------------------------------------
//  This is the ONE file to edit for prices, fees, phone, email, towns,
//  the form endpoint and pre-launch mode. Every page reads from here.
//
//  Editing tips:
//   • Keep the quotes around text:  phone: '580-555-1234',
//   • Numbers have no quotes or $:   price: 350,
//   • Keep the comma at the end of each line.
//   • After saving, the site rebuilds automatically (on Vercel
//     when you push; locally if `npm run dev` is running).
// =====================================================================

export const site = {
  // ---------------------------------------------------------------
  // LAUNCH SWITCH
  // true  = Book page shows the waitlist ("Launching February 2027").
  // false = Book page shows the full booking request form with prices.
  // ---------------------------------------------------------------
  prelaunch: true,
  launchDate: 'February 2027',

  // Rental terms page: true = shows a DRAFT banner and hides the page from
  // Google. Set to false once a lawyer has reviewed the terms.
  termsDraft: true,
  // Privacy policy page: same idea as termsDraft.
  privacyDraft: true,

  // ---------------------------------------------------------------
  // FORMS
  // All forms (booking, waitlist, contractors) send to this address.
  // Formspree: create a form at https://formspree.io, then paste its
  // endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'.
  // Leave as '' to disable sending (the form will show a warning).
  // ---------------------------------------------------------------
  formEndpoint: '',

  // Meta (Facebook) Pixel ID for ad tracking, e.g. '123456789012345'.
  // Find it in Meta Events Manager -> Data sources. Leave '' to turn it off.
  // When set: every page reports a PageView, and a waitlist sign-up
  // reports a Lead. The privacy policy updates itself to mention it.
  facebookPixelId: '',

  // ---------------------------------------------------------------
  // BUSINESS & CONTACT
  // ---------------------------------------------------------------
  name: 'Venture Environmental',
  // The registered business name, used in the footer and the legal pages.
  // Add "LLC" only AFTER the LLC is registered with the state:
  //   legalName: 'Venture Environmental LLC',
  legalName: 'Venture Environmental',
  shortName: 'Venture',
  tagline: 'Roll-off dumpster rentals in southern Oklahoma',
  domain: 'RentVenture.com',
  url: 'https://rentventure.com', // no trailing slash
  phone: '580-217-3131',
  email: 'hello@rentventure.com', // PLACEHOLDER — change to the real inbox
  city: 'Springer',
  state: 'OK',
  counties: ['Carter', 'Love', 'Murray', 'Marshall', 'Johnston'], // shaded on the map, used in page text

  // ---------------------------------------------------------------
  // LOGO & PHOTO
  // The full logo kit (all 13 versions, plus .ai and .pdf) is in brand/.
  // The website uses copies in public/assets/logo/:
  //   venture-logo.svg    pelican + wordmark (brand/svg/venture-03.svg),
  //                       works on white and on black
  //   venture-pelican.svg the pelican alone (brand/svg/venture-01.svg),
  //                       used for the browser-tab icon
  // To use a new photo, replace public/images/dumpster-*.webp/.jpg
  // (same names, sizes 640, 960 and 1200 pixels wide).
  // ---------------------------------------------------------------
  logo: {
    file: '/assets/logo/venture-logo.svg',
    png: '/assets/logo/venture-logo.png', // for Google and link previews
    icon: '/assets/logo/venture-pelican.svg',
    alt: 'Venture Environmental',
    width: 349.5, // the SVG's proportions
    height: 131.6,
  },
  photo: {
    file: '/images/dumpster', // dumpster-640.webp, dumpster-960.webp, ...
    alt: 'Venture Environmental 15-yard roll-off dumpster, black with a yellow top rail, lettered with 580-217-3131 and RentVenture.com',
    width: 1200,
    height: 896,
  },

  // ---------------------------------------------------------------
  // THE DUMPSTER
  // ---------------------------------------------------------------
  dumpster: {
    size: '15-yard',
    lengthFt: 12,
    widthFt: 7,
    heightFt: 5,
    doors: 'rear barn doors',
  },

  // ---------------------------------------------------------------
  // PRICES (all in dollars). `id` is used by the booking form —
  // don't change ids, but change anything else freely.
  // ---------------------------------------------------------------
  rentals: [
    { id: '3day', label: '3 days', days: 3, price: 275, tonsIncluded: 2 },
    { id: '7day', label: '7 days', days: 7, price: 350, tonsIncluded: 2, standard: true },
    { id: '14day', label: '14 days', days: 14, price: 425, tonsIncluded: 2 },
    { id: 'roofing', label: 'Roofing (7 days)', days: 7, price: 425, tonsIncluded: 3, note: 'For shingle tear-offs' },
  ],

  fees: {
    extraDay: 10, // per day past your rental period
    overweightPerTon: 65, // per ton over the included weight, prorated
    tripFee: 75, // if we can't place the can when we arrive
    prohibitedItem: 50, // plus actual disposal cost
    sameDay: 50, // same-day delivery, when available
    zone2: 50, // added delivery charge for Zone 2 towns
  },

  // Launch offers
  offers: {
    launchDiscount: 50, // $ off first rental for waitlist sign-ups and contractors
    contractorDiscount: 25, // $ off each rental after a contractor's first 3
    contractorDiscountAfter: 3,
    launchDiscountDays: 90, // launch discount must be booked within this many days after opening
  },
  // On-time promise: $ off the rental if we miss the delivery window.
  // Set to 0 to turn the promise off everywhere on the site.
  lateCredit: 25,
  // Free cancel/reschedule up to this many hours before delivery
  cancelNoticeHours: 24,

  // ---------------------------------------------------------------
  // SERVICE AREA
  // zone: 1 = base price, 2 = base price + fees.zone2
  // lat/lng place the town's pin on the service area map
  //       (label: 'left', 'above' or 'below' moves the name if it overlaps another)
  //       (the lake entries are approximate, for the general area)
  // page: true creates a page at /service-area/<slug>/
  //       (the text for each town page lives in src/config/towns.js)
  // ---------------------------------------------------------------
  zone1Description: 'Closest to Springer by road',
  zone2Description: 'Farther out, including the Lake Texoma area',
  towns: [
    { name: 'Ardmore', slug: 'ardmore', county: 'Carter', zone: 1, page: true, lat: 34.1743, lng: -97.1436, label: 'above' },
    { name: 'Springer', slug: 'springer', county: 'Carter', zone: 1, page: true, lat: 34.3082, lng: -97.138 },
    { name: 'Lone Grove', slug: 'lone-grove', county: 'Carter', zone: 1, page: true, lat: 34.1754, lng: -97.2631, label: 'left' },
    { name: 'Davis', slug: 'davis', county: 'Murray', zone: 1, page: true, lat: 34.5537, lng: -97.1189 },
    { name: 'Dickson', slug: 'dickson', county: 'Carter', zone: 1, page: true, lat: 34.1876, lng: -96.9856 },
    { name: 'Lake Murray area', slug: 'lake-murray', county: null, zone: 1, page: false, lat: 34.07, lng: -97.07, label: 'left' },
    { name: 'Marietta', slug: 'marietta', county: 'Love', zone: 2, page: true, lat: 33.937, lng: -97.117 },
    { name: 'Thackerville', slug: 'thackerville', county: 'Love', zone: 2, page: true, lat: 33.7937, lng: -97.1431 },
    { name: 'Madill', slug: 'madill', county: 'Marshall', zone: 2, page: true, lat: 34.0904, lng: -96.7717 },
    { name: 'Tishomingo', slug: 'tishomingo', county: 'Johnston', zone: 2, page: true, lat: 34.2362, lng: -96.6786 },
    { name: 'Sulphur', slug: 'sulphur', county: 'Murray', zone: 2, page: true, lat: 34.5076, lng: -96.9683 },
    { name: 'Lake Texoma area', slug: 'lake-texoma', county: null, zone: 2, page: false, lat: 33.9, lng: -96.75, label: 'below' },
  ],

  // ---------------------------------------------------------------
  // WHAT CAN'T GO IN THE DUMPSTER
  // ---------------------------------------------------------------
  prohibited: [
    'Concrete',
    'Brick',
    'Rock',
    'Dirt',
    'Gravel',
    'Sand',
    'Asphalt',
    'Tires',
    'Paint',
    'Chemicals',
    'Batteries',
    'Oil',
    'Fuel',
    'Hazardous waste',
    'Appliances with refrigerant (fridges, freezers, AC units)',
  ],
  shinglesNote: 'Shingles are allowed, up to the fill line.',

  // ---------------------------------------------------------------
  // WHAT CUSTOMERS CAN COUNT ON (the black band on the home page)
  // icon: one of the names in src/components/Icon.astro
  // ---------------------------------------------------------------
  promises: [
    { icon: 'dollar', title: 'Posted prices', text: 'Every rental price and every fee is on this site, with the exact dollar amount.' },
    { icon: 'shield', title: 'No surprise fees', text: 'If a fee could apply, you can read about it before you book. Nothing extra gets added.' },
    { icon: 'clock', title: 'On time, or $25 off', text: 'You get a delivery window. If we miss it, we take $25 off your rental.' }, // keep in step with lateCredit
    { icon: 'message', title: 'Text updates', text: 'We text you when the truck is on the way.' },
    { icon: 'sparkle', title: 'Clean cans', text: 'Our dumpsters show up clean, not caked with the last job.' },
    { icon: 'home', title: 'Driveway protection', text: 'We set boards under the can to help protect your driveway.' },
  ],
};

// ---------------------------------------------------------------------
// Helpers used by the pages. You don't need to edit below this line.
// ---------------------------------------------------------------------

/** Phone formatted for tap-to-call links, e.g. "tel:+15805551234" */
export const phoneHref = 'tel:+1' + site.phone.replace(/\D/g, '');

/** True while the phone number is still the 580-XXX-XXXX placeholder */
export const phoneIsPlaceholder = /x/i.test(site.phone);

/** "$350" */
export const money = (n) => '$' + Number(n).toLocaleString('en-US', Number.isInteger(Number(n)) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const standardRental = site.rentals.find((r) => r.standard) || site.rentals[0];
export const lowestPrice = Math.min(...site.rentals.map((r) => r.price));
export const highestPrice = Math.max(...site.rentals.map((r) => r.price));
/** e.g. "Carter, Love, Murray, Marshall and Johnston counties" */
export const countyList = site.counties.slice(0, -1).join(', ') + ' and ' + site.counties.at(-1) + ' counties';

export const zone1Towns = site.towns.filter((t) => t.zone === 1);
export const zone2Towns = site.towns.filter((t) => t.zone === 2);
export const townPages = site.towns.filter((t) => t.page);
