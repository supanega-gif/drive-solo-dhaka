// Business settings: contact, prices and links. All visible text lives in src/content/copy.ts.

export const site = {
  brandName: 'OwnWheel',
  whatsappNumber: '8801922603331', // international format, no +
  whatsappDisplay: '01922603331',
  mentoredCount: '4+',
  rescheduleNoticeHours: 10,
  packageValidityDays: 45, // Core
  vipValidityDays: 90,
  creditDays: 7, // the diagnostic fee is credited if the client buys a package within this many days

  // Leave empty until real ones exist: the page shows a placeholder box instead.
  heroPhoto: 'hero-road.svg', // file name of the hero photo in /public (shown 5:4, cropped to fit)
  mentorPhoto: 'mentor-art.svg', // file name of a photo in /public, e.g. 'mentor.jpg'
  videoUrl: '', // link to a client video
  // Visit counting (goatcounter.com, free, no cookies). Put your GoatCounter code here, e.g. 'ownwheel'
  // for ownwheel.goatcounter.com. Empty = no counting.
  goatcounter: 'ownwheel',

  testimonials: [] as { quote: string; name: string; detail?: string }[], // real quotes only, never invented

  // Names, features and button text for each id are in copy.ts under pricing.tiers.
  tiers: [
    { id: 'diagnostic', price: 1700, popular: false },
    { id: 'core', price: 13000, popular: true },
    { id: 'vip', price: 25000, popular: false },
  ] as const,
  topUp: { hours: 5, price: 5500 },
}

export type Tier = (typeof site.tiers)[number]

export const waLink = (msg: string) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`
