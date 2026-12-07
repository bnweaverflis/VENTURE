// =====================================================================
//  TOWN PAGE TEXT
//  ---------------------------------------------------------------------
//  The words on each /service-area/<town>/ page. Prices, zone and county
//  come from site.js automatically, so don't type prices here.
//
//  Keep it honest and local: facts about the town and practical tips.
//  Please don't add claims you can't back up ("hundreds of happy
//  customers", "fastest in Ardmore", etc.).
//
//  Fields:
//    title       – the page's <title> (shows in Google results)
//    description – the page's meta description (~150 characters)
//    intro       – first paragraph
//    projects    – short list of jobs a 15-yard can is a good fit for
//    tips        – placement and planning tips for this town
//    nearby      – slugs of nearby town pages to link to
// =====================================================================

export const townContent = {
  ardmore: {
    title: 'Dumpster Rental in Ardmore, OK | 15-Yard Roll-Off | Venture Environmental',
    description:
      'Roll-off dumpster rental in Ardmore, OK. 15-yard can from $275 with 2 tons included, posted prices, and boards under the can to protect your driveway.',
    intro:
      'Ardmore is the Carter County seat and the biggest town we serve. It sits in our base-price zone, a short drive down from our yard in Springer, so there is no extra delivery charge.',
    projects: [
      'Garage, attic and whole-house clean-outs',
      'Kitchen and bathroom remodels',
      'Flooring, drywall and carpet tear-outs',
      'Fence replacement and yard debris',
      'Move-outs and rental-property turnovers',
    ],
    tips: [
      'Most customers put the can on their driveway. Plan for about 12 feet of length plus room for the truck to back in and set it down.',
      'If the can needs to go on the street or in an alley, check with the City of Ardmore first about any permit or placement rules.',
      'Tell us about low wires, tree limbs or a tight gate in the notes when you book. It helps us bring the right plan for placement.',
    ],
    nearby: ['springer', 'lone-grove', 'marietta'],
  },

  springer: {
    title: 'Dumpster Rental in Springer, OK | Local Roll-Off | Venture Environmental',
    description:
      'Venture Environmental is based in Springer, OK. Rent a 15-yard roll-off dumpster from $275 with 2 tons included. Posted prices, no surprise fees.',
    intro:
      'Springer is home base for Venture Environmental. It is a small Carter County town north of Ardmore, and since our trucks start here, Springer deliveries are in our base-price zone.',
    projects: [
      'Barn, shop and outbuilding clean-outs',
      'Roof tear-offs (ask about the roofing rental)',
      'Remodels and repair jobs',
      'Clearing out an inherited or long-held property',
      'Brush and fence-line clean-up',
    ],
    tips: [
      'On rural lots, pick a flat, firm spot the truck can reach without crossing soft ground. Wet pastures and fresh-dug areas can stop a delivery.',
      'Mark septic tanks, lateral lines, water lines or anything buried near where you want the can. A loaded roll-off is heavy.',
      'If we can\'t safely place the can when we arrive, a trip fee applies, so a quick note about your site saves everyone a second trip.',
    ],
    nearby: ['ardmore', 'davis', 'lone-grove'],
  },

  'lone-grove': {
    title: 'Dumpster Rental in Lone Grove, OK | 15-Yard Roll-Off | Venture Environmental',
    description:
      'Rent a 15-yard roll-off dumpster in Lone Grove, OK. Base-price zone, 2 tons included, rear barn doors for easy loading, and text updates on delivery day.',
    intro:
      'Lone Grove sits just west of Ardmore along US-70 in Carter County. It is in our base-price zone, so there is no added delivery charge.',
    projects: [
      'Home clean-outs before or after a move',
      'Storm clean-up and damaged materials',
      'Remodel debris: cabinets, drywall, flooring',
      'Old furniture and household junk',
      'Deck and fence tear-downs',
    ],
    tips: [
      'The can has rear barn doors that swing open, so you can walk heavy items in instead of lifting them over the side. Leave room behind it for the doors to open.',
      'Heavy material like concrete, brick, dirt and rock isn\'t allowed. If your project has a lot of it, ask us about other options before you book.',
      'Load heavy items first and spread weight evenly. It keeps the load safe to haul.',
    ],
    nearby: ['ardmore', 'springer', 'marietta'],
  },

  davis: {
    title: 'Dumpster Rental in Davis, OK | Murray County Roll-Off | Venture Environmental',
    description:
      'Roll-off dumpster rental in Davis, OK. 15-yard can from $275, base-price zone, 2 tons included. Posted prices and on-time delivery windows.',
    intro:
      'Davis is in Murray County, north of Springer along I-35 near the Arbuckle Mountains. It falls within our base-price zone, so there is no added delivery charge.',
    projects: [
      'Cabin and weekend-place clean-outs',
      'Remodels and repairs',
      'Roof tear-offs (ask about the roofing rental)',
      'Garage and storage clean-outs',
      'Estate and move-out clean-ups',
    ],
    tips: [
      'Hilly or sloped lots need a level spot for the can. If your driveway has a steep grade, mention it when you book.',
      'If you\'re clearing out a property you don\'t live at, tell us who will be on site, or how to reach you, on delivery day.',
      'Need it longer than planned? Extra days are a flat daily rate, listed on the Pricing page.',
    ],
    nearby: ['springer', 'sulphur', 'ardmore'],
  },

  dickson: {
    title: 'Dumpster Rental in Dickson, OK | 15-Yard Roll-Off | Venture Environmental',
    description:
      'Roll-off dumpster rental in Dickson, OK. 15-yard can from $275 with 2 tons included, posted prices, and boards under the can to protect your driveway.',
    intro:
      'Dickson is in Carter County, just east of Ardmore on OK-199. It falls within our base-price zone, so there is no added delivery charge.',
    projects: [
      'House and garage clean-outs',
      'Remodel and repair debris',
      'Roof tear-offs (ask about the roofing rental)',
      'Farm, barn and shop clean-ups',
      'Move-outs and rental turnovers',
    ],
    tips: [
      'On rural properties, choose a spot with firm ground and a clear path for the truck.',
      'Tell us about gates, tight turns, low wires or soft ground in your booking notes.',
      'Keep the load at or below the fill line. Overfilled cans can\'t be hauled safely.',
    ],
    nearby: ['ardmore', 'tishomingo', 'madill'],
  },

  marietta: {
    title: 'Dumpster Rental in Marietta, OK | Love County Roll-Off | Venture Environmental',
    description:
      'Rent a 15-yard roll-off dumpster in Marietta, OK. Zone 2 delivery, 2 tons included, posted prices and no surprise fees. Serving Love County.',
    intro:
      'Marietta is the Love County seat, south of Ardmore on I-35. It is in our Zone 2 delivery area, which adds a flat delivery charge to the posted price. The estimate on our booking page includes it automatically.',
    projects: [
      'House and garage clean-outs',
      'Remodel and repair debris',
      'Roof tear-offs (ask about the roofing rental)',
      'Farm and shop clean-ups',
      'Move-outs and rental turnovers',
    ],
    tips: [
      'On rural properties, choose a spot with firm ground and a clear path for the truck.',
      'Keep the load at or below the fill line. Overfilled cans can\'t be hauled safely.',
      'If you\'re close to the lake, see the Lake Texoma or Lake Murray area notes on our Service Area page.',
    ],
    nearby: ['thackerville', 'madill', 'ardmore'],
  },

  thackerville: {
    title: 'Dumpster Rental in Thackerville, OK | 15-Yard Roll-Off | Venture Environmental',
    description:
      'Roll-off dumpster rental in Thackerville, OK and the Lake Texoma area. 15-yard can, 2 tons included, Zone 2 delivery. Posted prices.',
    intro:
      'Thackerville is in Love County, near the Red River and the Texas line. It is in our Zone 2 delivery area, along with the Lake Texoma area, which adds a flat delivery charge to the posted price.',
    projects: [
      'Lake house and cabin clean-outs',
      'Remodel and repair debris',
      'Roof tear-offs (ask about the roofing rental)',
      'Move-ins, move-outs and property turnovers',
      'Storm clean-up',
    ],
    tips: [
      'Lake-area roads and drives can be narrow or steep. Tell us about gates, tight turns or low branches in your booking notes.',
      'Planning a lake-house clean-out for a weekend? A 3-day rental may be all you need.',
      'Same-day delivery is sometimes available for an added fee. Call to check.',
    ],
    nearby: ['marietta', 'madill', 'ardmore'],
  },

  madill: {
    title: 'Dumpster Rental in Madill, OK | Marshall County Roll-Off | Venture Environmental',
    description:
      'Rent a 15-yard roll-off dumpster in Madill, OK. Zone 2 delivery, 2 tons included, posted prices and no surprise fees. Serving Marshall County and Lake Texoma.',
    intro:
      'Madill is the Marshall County seat, east of Ardmore on US-70 and just north of Lake Texoma. It is in our Zone 2 delivery area, which adds a flat delivery charge to the posted price. The estimate on our booking page includes it automatically.',
    projects: [
      'House and garage clean-outs',
      'Lake house and cabin clean-outs',
      'Remodel and repair debris',
      'Roof tear-offs (ask about the roofing rental)',
      'Move-outs and rental turnovers',
    ],
    tips: [
      'On rural properties, choose a spot with firm ground and a clear path for the truck.',
      'Lake-area roads and drives can be narrow or steep. Tell us about gates, tight turns or low branches in your booking notes.',
      'Keep the load at or below the fill line. Overfilled cans can\'t be hauled safely.',
    ],
    nearby: ['tishomingo', 'marietta', 'ardmore'],
  },

  tishomingo: {
    title: 'Dumpster Rental in Tishomingo, OK | Johnston County Roll-Off | Venture Environmental',
    description:
      'Rent a 15-yard roll-off dumpster in Tishomingo, OK. Zone 2 delivery, 2 tons included, posted prices and no surprise fees. Serving Johnston County.',
    intro:
      'Tishomingo is the Johnston County seat, east of Ardmore on OK-199. It is in our Zone 2 delivery area, which adds a flat delivery charge to the posted price. The estimate on our booking page includes it automatically.',
    projects: [
      'House and garage clean-outs',
      'Remodel and repair debris',
      'Roof tear-offs (ask about the roofing rental)',
      'Farm, barn and shop clean-ups',
      'Move-outs and rental turnovers',
    ],
    tips: [
      'On rural properties, choose a spot with firm ground and a clear path for the truck.',
      'Tell us about gates, tight turns, low wires or soft ground in your booking notes.',
      'Keep the load at or below the fill line. Overfilled cans can\'t be hauled safely.',
    ],
    nearby: ['dickson', 'madill', 'ardmore'],
  },

  sulphur: {
    title: 'Dumpster Rental in Sulphur, OK | Murray County Roll-Off | Venture Environmental',
    description:
      'Rent a 15-yard roll-off dumpster in Sulphur, OK. Zone 2 delivery, 2 tons included, boards under the can to protect your driveway. Posted prices.',
    intro:
      'Sulphur is the Murray County seat, home to the Chickasaw National Recreation Area. It is in our Zone 2 delivery area, which adds a flat delivery charge to the posted price.',
    projects: [
      'Home and garage clean-outs',
      'Remodel and repair debris',
      'Roof tear-offs (ask about the roofing rental)',
      'Rental-property turnovers',
      'Estate clean-outs',
    ],
    tips: [
      'We set boards under the can to help protect your driveway. Point out anything else you want us to avoid, like sprinkler heads or a new slab.',
      'Paint, chemicals, batteries and other hazardous items can\'t go in the can. Check the full list before you start loading.',
      'Not sure which rental length fits? The 7-day rental is our standard and covers most weekend-plus projects.',
    ],
    nearby: ['davis', 'springer', 'ardmore'],
  },
};
