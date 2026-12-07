// =====================================================================
//  FAQ — questions and answers
//  ---------------------------------------------------------------------
//  Prices and fees are pulled from site.js automatically (the ${...}
//  parts), so they stay correct when you change prices there.
//  Answers can use simple HTML: <p>, <a href="...">, <strong>.
//  `home: true` also shows the question in the FAQ preview on the home page.
// =====================================================================
import { site, money, standardRental } from './site.js';

const f = site.fees;
const d = site.dumpster;
const roofing = site.rentals.find((r) => r.id === 'roofing');

export const faqs = [
  {
    topic: 'Size',
    home: true,
    q: 'What size dumpster do you rent?',
    a: `<p>We rent one size: a ${d.size} roll-off. It is ${d.lengthFt} feet long, ${d.widthFt} feet wide and ${d.heightFt} feet tall, with ${d.doors} so you can walk heavy items in instead of lifting them over the side.</p>`,
  },
  {
    topic: 'Size',
    q: 'Will it fit in my driveway?',
    a: `<p>The can is ${d.lengthFt} feet long and ${d.widthFt} feet wide. The truck also needs room to back in and set it down, plus clearance overhead for the bed to tilt. If you're not sure, call us or describe your spot in the notes when you book.</p>`,
  },
  {
    topic: 'Weight',
    home: true,
    q: 'How much weight is included?',
    a: `<p>Standard rentals include ${standardRental.tonsIncluded} tons (4,000 lbs). The roofing rental includes ${roofing.tonsIncluded} tons (6,000 lbs). Anything over that is ${money(f.overweightPerTon)} per ton, prorated, so you only pay for the actual extra weight. You get the scale ticket.</p><p>Example: if a standard rental weighs 2.5 tons, you'd pay for half a ton extra: ${money(f.overweightPerTon / 2)}.</p>`,
  },
  {
    topic: 'What goes in',
    home: true,
    q: 'What can’t I put in the dumpster?',
    a: `<p>Not allowed: ${site.prohibited.join(', ').toLowerCase()}.</p><p>${site.shinglesNote} If we find prohibited items, there's a ${money(f.prohibitedItem)} fee plus the actual cost to dispose of them.</p>`,
  },
  {
    topic: 'What goes in',
    q: 'Can I throw away shingles?',
    a: `<p>Yes. Shingles are allowed up to the fill line. Shingles are heavy, so plan for weight. There's also a roofing rental: 7 days with ${roofing.tonsIncluded} tons included for ${money(roofing.price)}.</p>`,
  },
  {
    topic: 'What goes in',
    q: 'How full can I load it?',
    a: `<p>Load up to the fill line and no higher. An overfilled can isn't safe to haul. Put heavy items in first and spread the weight evenly.</p>`,
  },
  {
    topic: 'Rental length',
    home: true,
    q: 'How long can I keep it?',
    a: `<p>Choose ${site.rentals
      .filter((r) => r.id !== 'roofing')
      .map((r) => `${r.days} days (${money(r.price)})`)
      .join(', ')}. The delivery day counts as day 1, and the rental ends the day you ask for pickup. Need more time? Extra days are ${money(f.extraDay)} per day.</p>`,
  },
  {
    topic: 'Rental length',
    q: 'Can I cancel or change my delivery date?',
    a: `<p>Yes, free of charge up to ${site.cancelNoticeHours} hours before delivery. After that, or once the truck is on the way, the ${money(f.tripFee)} trip fee applies.</p>`,
  },
  {
    topic: 'Delivery',
    q: 'Do you protect my driveway?',
    a: `<p>Yes. We set boards under the can to help protect your driveway. Point out anything else you want us to avoid, like sprinkler heads, a septic system or new concrete.</p>`,
  },
  {
    topic: 'Delivery',
    q: 'When will you deliver?',
    a: `<p>We give you a delivery window and text you when the truck is on the way. If we miss your window, we take ${money(site.lateCredit)} off your rental. Same-day delivery is ${money(f.sameDay)} extra when available.</p>`,
  },
  {
    topic: 'Delivery',
    q: 'What if you can’t place the dumpster?',
    a: `<p>Tell us exactly where you want the can and how to reach you, and make sure the spot is clear. If we can't place the can when we arrive (blocked driveway, no safe spot), there's a ${money(f.tripFee)} trip fee.</p>`,
  },
  {
    topic: 'Pricing',
    q: 'Does delivery cost extra?',
    a: `<p>No extra charge in our base zone: ${site.towns
      .filter((t) => t.zone === 1)
      .map((t) => t.name)
      .join(', ')} pay the posted price. For ${site.towns
      .filter((t) => t.zone === 2)
      .map((t) => t.name)
      .join(', ')}, add ${money(f.zone2)} for delivery. The booking form adds it for you.</p>`,
  },
  {
    topic: 'Pricing',
    q: 'How do I pay?',
    a: `<p>We take a card on file when we confirm your booking. The rental is charged on delivery day. Extra days or extra weight are charged after pickup, and we send you an itemized bill with the scale ticket first. Contractors with a few rentals can switch to monthly billing.</p>`,
  },
  {
    topic: 'Pricing',
    q: 'Are there any hidden fees?',
    a: `<p>No. Every fee that could apply is on our <a href="/pricing/">Pricing page</a> with the exact amount: extra days, extra weight, trip fee, prohibited items and same-day delivery.</p>`,
  },
];

/** Plain-text answer (no HTML), used for Google's FAQ structured data */
export const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
