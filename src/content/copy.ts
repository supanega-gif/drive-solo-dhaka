// Every word on the site, in English (en) and Bangla (bn). Numbers and prices live in src/config/site.ts.
// To change wording: edit both `en` and `bn` below. TypeScript fails the build if `bn` is missing a key.
// The Bangla text needs a native speaker's proofread before launch.

import { site } from '../config/site'

export type Lang = 'en' | 'bn'

const bnDigits = '০১২৩৪৫৬৭৮৯'
// Bangla numerals for the Bangla version, Western numerals for English
export const num = (lang: Lang, v: string | number) =>
  lang === 'bn' ? String(v).replace(/[0-9]/g, (d) => bnDigits[+d]) : String(v)
export const tk = (lang: Lang, n: number) => num(lang, `৳${n.toLocaleString('en-US')}`)

const d = site.creditDays
const resched = site.rescheduleNoticeHours
const valid = site.packageValidityDays
const vipValid = site.vipValidityDays

const en = {
  switchTo: 'বাংলা',
  switchLabel: 'বাংলায় দেখুন (View in Bangla)',
  nav: ['Why your car', 'Safety', 'Packages', 'FAQ'],
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  heroPhoto: 'Photo coming',
  hero: {
    h1: 'Own a car in Dhaka, yet still rely on a driver?',
    sub: 'Learn to drive in your own car, at your own time.',
    cta: 'Book a trial lesson',
    second: 'See the packages',
  },
  compare: {
    title: 'What changes when you learn in your own car',
    school: 'Typical driving school', us: 'Private lessons in your car', schoolPrefix: 'Driving school: ',
    rows: [
      ['The car', 'Usually the school’s own training car, often a manual', 'Your own sedan or SUV from the first minute'],
      ['The lesson', 'Usually starts at the training centre', 'A full 90 minutes, 1-on-1, starting at your gate'],
      ['The roads', 'Usually set routes, rarely your own streets or basement ramp', 'The streets around your home, roundabouts and your exact parking spot'],
      ['The time', 'Usually the school’s class times', 'Any time you choose. 5–7 AM is best: almost no cars or pedestrians'],
    ],
  },
  safety: {
    title: 'What keeps you, and your car, safe',
    intro: 'Your car has no instructor pedals, so safety comes from the order you learn in and from what is agreed before the first session.',
    licence: 'Signed safety agreement',
    licenceNote: 'Read and signed by both of us before lesson 1.',
    termsLink: 'Read the safety & liability terms',
    rec: 'REC 05:42',
    recTitle: 'Every session on the road camera',
    recPlace: 'Gulshan Avenue',
    items: [
      ['ID and licence shown first', 'You see my national ID (NID) and driving licence before the first lesson.'],
      ['Quiet roads before main roads', 'Beginners start between 5 and 7 AM, when the lanes are nearly empty, and stay off main roads until car control is solid.'],
      ['Recorded for both of us', 'Every session is recorded on a road camera, and I also record inside the car, for the safety of both of us. You get short review clips privately, to improve faster.'],
      ['Private by default', 'You pick the time, so lessons can happen before your driver arrives. Footage is never shared publicly without your written consent.'],
    ],
  },
  mentor: {
    title: 'Who sits beside you',
    name: 'Ahnaf Akbar',
    bio: "I'm Ahnaf. I've been driving for 7 years without a serious accident. I teach car owners to drive their own car in real Dhaka traffic: calmly, one person at a time, starting on quiet roads. Complete beginner or just out of practice, we go at your pace.",
    photoSlot: 'Photo coming: Ahnaf at the wheel',
    mentored: (n: string) => [`${n} car owners`, ' have already moved from the passenger seat to driving themselves.'] as [string, string],
    videoSlot: 'Video coming: a client’s first solo drive to Gulshan 2',
    watch: 'Watch: a client’s first solo drive',
  },
  pricing: {
    payment: 'Pay in full, or 50% before lesson 1 and 50% before lesson 4. Cash, bKash or bank transfer.',
    validity: `Use all lessons within ${valid} days of the first lesson for Core, or ${vipValid} days for VIP.`,
    topUp: (h: string, p: string) => `Need more practice after Core or VIP? ${h} extra lessons for ${p}.`,
    tiers: {
      diagnostic: { name: 'Trial Lesson', duration: '1 lesson', tagline: 'Try one lesson before you commit', cta: 'Book trial lesson',
        features: ['One 90-minute lesson in your car', 'I check your driving and tell you what to work on', `The ৳1,700 is taken off Core or VIP if you book within ${d} days`] },
      core: { name: 'Core Package', duration: '11 lessons', tagline: 'From zero to road-ready', cta: 'Book Core',
        features: ['11 lessons of 90 minutes', 'Quiet lanes first, then main roads, roundabouts and U-turns', 'Basement and parallel parking', 'Short video clips of your drives to review'] },
      vip: { name: 'VIP Package', duration: '25 lessons', tagline: 'From zero to confident anywhere', cta: 'Book VIP',
        features: ['Everything in Core, plus 14 more lessons', 'Practice on your real route to the office', 'Night and flyover driving', "Help applying for your BRTA learner's permit"] },
    },
  },
  faq: {
    title: 'Questions people ask first',
    items: [
      ["What if my car doesn't have instructor pedals?", 'Your first sessions stay in empty residential lanes early in the morning. You never enter main traffic until your braking and judgement are verified safe, with verbal guidance and the handbrake within reach.'],
      ["Do I need a BRTA learner's permit first?", "A valid BRTA learner's permit or licence is needed to drive on public roads. Without one yet, we start inside gated private lanes and help you apply for the e-learner permit online."],
      ['Will my driver find out while I am learning?', 'Not unless you tell them. You choose the lesson time, so it can be before your driver starts work.'],
      ['What if I need to reschedule?', `Message on WhatsApp at least ${resched} hours ahead and the session moves within your package's validity at no charge.`],
      ['Who pays if my car is damaged?', 'You do, for your own car and for damage to others, unless it is caused by gross negligence on my part. Your car needs active insurance before we start. The full terms are on the Safety page.'],
      ['Do I have to buy a package after the trial?', `No. If you book Core or VIP within ${d} days, the trial fee is taken off the price.`],
      ['Can I get a refund?', 'No, payments are not refunded, except that if I cannot finish your lessons, I refund the unused ones. If something happens to you or to me, your days may be extended once the reason is verified.'],
      ['What if it rains?', 'Lessons go ahead in the rain. If roads are flooded or there is a storm, we move the lesson free of charge.'],
      ['Can women book?', 'Yes. A family member is always welcome at your first lesson, you can choose a full daylight time, you can share your live location with family during lessons, and I can show you my NID and driving licence on WhatsApp before the day.'],
      ['Can family ride along?', 'A family member can join some lessons, but not every one. Women can always bring one to the first lesson.'],
      ['Can I pay in instalments?', 'Yes. Multi-hour packages can be paid in full, or 50% when you sign before Session 1 and 50% before Session 4, by cash, bKash or bank transfer.'],
    ],
  },
  close: {
    title: "Ready to take the driver's seat of your own car?",
    sub: `Start with one trial lesson at your gate. Book a package within ${d} days and the fee is taken off.`,
    cta: 'Book a trial lesson',
    callback: 'Ask for a call back on WhatsApp',
  },
  footer: { bio: 'One-on-one driving lessons in Dhaka, in your own car and at a time you choose. Taught by Ahnaf Akbar: 7 years of driving, no serious accidents.', coverage: 'Gulshan, Banani, Mohakhali, Dhaka Cantonment, Dhanmondi', sessions: 'Flexible times, 5–7 AM recommended', terms: 'Safety & liability terms' },
  modal: {
    note: 'Lessons run at any time that suits you. 5–7 AM is safest: the roads are nearly empty.',
    area: 'Area', car: 'Car type', time: 'Preferred start time', optional: '(optional)', none: 'No preference', close: 'Close', submit: 'Continue on WhatsApp',
    areas: ['Gulshan', 'Banani', 'Mohakhali', 'Dhaka Cantonment', 'Dhanmondi'],
    cars: ['Automatic sedan', 'Automatic SUV', 'Manual'],
    times: ['5:00 AM', '5:30 AM', '6:00 AM', 'Another time (we will agree on WhatsApp)'],
  },
  steps: {
    title: 'What happens after you message',
    n: (i: number) => num('en', i),
    items: [
      ['We agree a time', 'Tell me your area, your car and the time that suits you, on WhatsApp.'],
      ['I come to your gate', 'You see my NID and driving licence before we start.'],
      ['We sign and you pay', 'We both sign the safety agreement, and you pay for the trial lesson.'],
      ['You drive', 'After 90 minutes in your own car, I tell you what to work on. Then you decide about a package.'],
    ],
  },
  teaser: { title: 'Three ways to start', more: 'See full package details' },
  pkgPage: { h1: 'Packages and prices', sub: 'Every lesson is 90 minutes, 1-on-1, in your own car, starting at your gate at a time you choose. 5–7 AM is recommended.', back: '← Back to home' },
  terms: {
    h1: 'Safety & liability terms',
    sub: 'The key points of the agreement we both sign before your first lesson. Ask on WhatsApp for the full copy.',
    groups: [
      ['Before the first lesson', [
        "Have a valid BRTA learner's permit or driving licence for public roads. Without one, lessons stay inside private or gated lanes until your permit arrives.",
        'Your car must be roadworthy, with valid registration, tax token, fitness certificate and insurance, and enough fuel for the lesson.',
        'We both sign the agreement, and you see my NID and driving licence.',
      ]],
      ['During lessons', [
        'Beginners start on quiet residential roads at low-traffic hours, before moving to main roads and parking.',
        'Follow my spoken instructions straight away. In an emergency I may pull the handbrake or help with the steering.',
        'Every lesson is recorded on a road camera, and I also record inside the car (video and sound), for the safety of both of us and for review. Footage stays private and is never shared publicly without your written consent.',
      ]],
      ['Who is responsible', [
        'Driving lessons carry some risk, and you are the one driving your car.',
        'You are responsible for damage to your car or to others during lessons, unless it is caused by gross negligence on my part.',
        'Traffic fines while you are driving are yours to pay.',
      ]],
      ['Payment', [
        'Trial lesson: paid before the lesson starts.',
        'Packages: paid in full, or 50% before lesson 1 and 50% before lesson 4. Cash, bKash or bank transfer.',
        `All lessons must be used within ${valid} days of the first lesson for Core, or ${vipValid} days for VIP.`,
        'Payments are not refunded, except that if I cannot finish your lessons, I refund the unused ones. If something happens to you or to me, the days may be extended once the reason is verified.',
      ]],
      ['Timing and rescheduling', [
        'Lessons start on time. If you are late, the lost time comes out of the lesson.',
        `Either of us can reschedule free of charge with at least ${resched} hours' notice.`,
        'Lessons go ahead in the rain. If roads are flooded or there is a storm, we move the lesson free of charge.',
      ]],
    ] as [string, string[]][],
  },
  bar: 'Book trial lesson',
  wa: {
    diagnostic: (p: string) => `Hi Ahnaf, I'd like to book a trial lesson (${p}).`,
    general: "Hi Ahnaf, I'm interested in private driving lessons in Dhaka.",
    callback: 'Hi Ahnaf, please call me back about private driving lessons.',
    pkg: (name: string, p: string, dur: string) => `Hi Ahnaf, I'd like to book: ${name} (${p}, ${dur}).`,
    area: 'Area', car: 'Car', time: 'Preferred time',
  },
}

const bn: typeof en = {
  switchTo: 'English',
  switchLabel: 'View in English',
  nav: ['কেন নিজের গাড়ি', 'নিরাপত্তা', 'প্যাকেজ', 'প্রশ্নোত্তর'],
  menuOpen: 'মেনু খুলুন',
  menuClose: 'মেনু বন্ধ করুন',
  heroPhoto: 'ছবি আসছে',
  hero: {
    h1: 'ঢাকায় নিজের গাড়ি আছে, তবুও ড্রাইভারের উপর নির্ভর করছেন?',
    sub: 'নিজের গাড়িতে, নিজের সময়ে ড্রাইভিং শিখুন।',
    cta: 'ট্রায়াল ক্লাস বুক করুন',
    second: 'প্যাকেজগুলো দেখুন',
  },
  compare: {
    title: 'নিজের গাড়িতে শিখলে কী বদলায়',
    school: 'সাধারণ ড্রাইভিং স্কুল', us: 'আপনার গাড়িতে ব্যক্তিগত ক্লাস', schoolPrefix: 'ড্রাইভিং স্কুল: ',
    rows: [
      ['গাড়ি', 'সাধারণত স্কুলের নিজস্ব ট্রেনিং গাড়ি, প্রায়ই ম্যানুয়াল', 'প্রথম মিনিট থেকেই আপনার নিজের সেডান বা SUV'],
      ['ক্লাস', 'সাধারণত ট্রেনিং সেন্টার থেকে শুরু', 'পুরো ৯০ মিনিট, একান্তে, আপনার গেট থেকে শুরু'],
      ['রাস্তা', 'সাধারণত নির্ধারিত রুট, আপনার নিজের রাস্তা বা বেসমেন্ট র‍্যাম্পে কমই', 'আপনার বাসার আশপাশের রাস্তা, গোলচত্বর আর আপনার নিজের পার্কিং স্পট'],
      ['সময়', 'সাধারণত স্কুলের ঠিক করা সময়', 'আপনার পছন্দের যেকোনো সময়। ভোর ৫–৭টা সবচেয়ে ভালো: রাস্তায় গাড়ি ও পথচারী প্রায় থাকে না'],
    ],
  },
  safety: {
    title: 'যা আপনাকে আর আপনার গাড়িকে নিরাপদ রাখে',
    intro: 'আপনার গাড়িতে প্রশিক্ষকের আলাদা প্যাডেল নেই, তাই নিরাপত্তা আসে শেখার ক্রম থেকে এবং প্রথম ক্লাসের আগে যা চুক্তি হয় তা থেকে।',
    licence: 'স্বাক্ষরিত নিরাপত্তা চুক্তি',
    licenceNote: 'প্রথম ক্লাসের আগে আমরা দুজনেই পড়ে স্বাক্ষর করি।',
    termsLink: 'নিরাপত্তা ও দায়বদ্ধতার শর্তাবলি পড়ুন',
    rec: 'REC ০৫:৪২',
    recTitle: 'প্রতিটি ক্লাস রোড ক্যামেরায় রেকর্ড হয়',
    recPlace: 'গুলশান এভিনিউ',
    items: [
      ['প্রথমে পরিচয়পত্র ও লাইসেন্স', 'প্রথম ক্লাসের আগে আপনি আমার জাতীয় পরিচয়পত্র (NID) ও ড্রাইভিং লাইসেন্স দেখতে পাবেন।'],
      ['মেইন রোডের আগে শান্ত রাস্তা', 'নতুনরা ভোর ৫–৭টার মধ্যে শুরু করেন, যখন গলি প্রায় ফাঁকা থাকে, এবং গাড়ির নিয়ন্ত্রণ পাকা না হওয়া পর্যন্ত মেইন রোডে যান না।'],
      ['দুপক্ষের নিরাপত্তায় রেকর্ডিং', 'দুপক্ষের নিরাপত্তার জন্য প্রতিটি ক্লাস রোড ক্যামেরায় রেকর্ড হয়, গাড়ির ভেতরেও রেকর্ড করা হয়। দ্রুত উন্নতির জন্য ছোট রিভিউ ক্লিপ আপনাকে একান্তে পাঠানো হয়।'],
      ['গোপনীয়তা নিশ্চিত', 'সময় আপনি ঠিক করেন, তাই ড্রাইভার আসার আগেই ক্লাস হতে পারে। আপনার লিখিত অনুমতি ছাড়া কোনো ফুটেজ কখনো প্রকাশ করা হয় না।'],
    ],
  },
  mentor: {
    title: 'আপনার পাশে কে বসবেন',
    name: 'আহনাফ আকবর',
    bio: 'আমি আহনাফ। ৭ বছর ধরে কোনো গুরুতর দুর্ঘটনা ছাড়া গাড়ি চালাচ্ছি। ঢাকার আসল ট্রাফিকে গাড়ির মালিকদের নিজের গাড়ি চালানো শেখাই: শান্তভাবে, একবারে একজনকে, শান্ত রাস্তা থেকে শুরু করে। একদম নতুন হোন বা অনেকদিন চালাননি, আপনার গতিতেই এগোব।',
    photoSlot: 'ছবি আসছে: স্টিয়ারিংয়ে আহনাফ',
    mentored: (n: string) => [`${num('bn', n)} জন গাড়ির মালিক`, ' ইতিমধ্যে যাত্রীর আসন থেকে নিজে গাড়ি চালানো শুরু করেছেন।'] as [string, string],
    videoSlot: 'ভিডিও আসছে: একজন ক্লায়েন্টের প্রথম একা গুলশান ২ পর্যন্ত ড্রাইভ',
    watch: 'দেখুন: একজন ক্লায়েন্টের প্রথম একা ড্রাইভ',
  },
  pricing: {
    payment: 'পুরো টাকা একবারে, অথবা প্রথম ক্লাসের আগে ৫০% ও চতুর্থ ক্লাসের আগে ৫০%। নগদ, বিকাশ বা ব্যাংক ট্রান্সফার।',
    validity: `প্রথম ক্লাস থেকে Core-এর সব ক্লাস ${num('bn', valid)} দিনের মধ্যে, আর VIP-এর সব ক্লাস ${num('bn', vipValid)} দিনের মধ্যে শেষ করতে হবে।`,
    topUp: (h: string, p: string) => `Core বা VIP-এর পরে আরও অনুশীলন লাগবে? ${h}টি অতিরিক্ত ক্লাস ${p}।`,
    tiers: {
      diagnostic: { name: 'ট্রায়াল ক্লাস', duration: '১টি ক্লাস', tagline: 'প্যাকেজ নেওয়ার আগে একটি ক্লাস করে দেখুন', cta: 'ট্রায়াল ক্লাস বুক করুন',
        features: ['আপনার গাড়িতে ৯০ মিনিটের একটি ক্লাস', 'আপনার ড্রাইভিং দেখে কোথায় উন্নতি দরকার তা বলে দেব', `${num('bn', d)} দিনের মধ্যে Core বা VIP নিলে ৳১,৭০০ বাদ যাবে`] },
      core: { name: 'Core প্যাকেজ', duration: '১১টি ক্লাস', tagline: 'শূন্য থেকে রাস্তায় নামার জন্য তৈরি', cta: 'Core বুক করুন',
        features: ['৯০ মিনিটের ১১টি ক্লাস', 'প্রথমে শান্ত গলি, তারপর মেইন রোড, গোলচত্বর ও ইউ-টার্ন', 'বেসমেন্ট ও প্যারালাল পার্কিং', 'রিভিউয়ের জন্য আপনার ড্রাইভের ছোট ভিডিও ক্লিপ'] },
      vip: { name: 'VIP প্যাকেজ', duration: '২৫টি ক্লাস', tagline: 'শূন্য থেকে যেকোনো রাস্তায় আত্মবিশ্বাসী', cta: 'VIP বুক করুন',
        features: ['Core-এর সবকিছু, সাথে আরও ১৪টি ক্লাস', 'আপনার আসল অফিস রুটে অনুশীলন', 'রাতে ও ফ্লাইওভারে ড্রাইভিং', 'BRTA লার্নার পারমিটের আবেদনে সহায়তা'] },
    },
  },
  faq: {
    title: 'সবাই প্রথমে যা জানতে চান',
    items: [
      ['আমার গাড়িতে প্রশিক্ষকের প্যাডেল না থাকলে?', 'প্রথম ক্লাসগুলো হয় ভোরবেলা ফাঁকা আবাসিক গলিতে। আপনার ব্রেক ও বিচারবুদ্ধি নিরাপদ প্রমাণিত না হওয়া পর্যন্ত আপনি মেইন রোডে যাবেন না; মুখে নির্দেশনা আর হ্যান্ডব্রেক সবসময় হাতের নাগালে থাকে।'],
      ['আগে কি BRTA লার্নার পারমিট লাগবে?', 'পাবলিক রাস্তায় চালাতে বৈধ BRTA লার্নার পারমিট বা লাইসেন্স লাগবে। এখনো না থাকলে আমরা গেটওয়ালা ব্যক্তিগত গলিতে শুরু করি এবং অনলাইনে ই-লার্নার পারমিটের আবেদনে সাহায্য করি।'],
      ['শেখার সময় আমার ড্রাইভার কি জেনে যাবেন?', 'আপনি না বললে নয়। ক্লাসের সময় আপনি ঠিক করেন, তাই ড্রাইভারের ডিউটি শুরুর আগেই হতে পারে।'],
      ['সময় বদলাতে হলে?', `অন্তত ${num('bn', resched)} ঘণ্টা আগে WhatsApp-এ জানালে ক্লাসটি আপনার প্যাকেজের মেয়াদের মধ্যে বিনা খরচে সরানো যাবে।`],
      ['আমার গাড়ির ক্ষতি হলে খরচ কার?', 'আপনার, নিজের গাড়ি ও অন্যের ক্ষতি দুটোরই, যদি না তা আমার গুরুতর অবহেলায় ঘটে। শুরুর আগে গাড়ির ইন্স্যুরেন্স চালু থাকতে হবে। পুরো শর্ত নিরাপত্তা পেজে আছে।'],
      ['ট্রায়ালের পরে কি প্যাকেজ নিতেই হবে?', `না। ${num('bn', d)} দিনের মধ্যে Core বা VIP নিলে ট্রায়ালের ফি দাম থেকে বাদ যাবে।`],
      ['টাকা কি ফেরত পাওয়া যায়?', 'না, টাকা ফেরত দেওয়া হয় না। তবে আমি আপনার ক্লাস শেষ করতে না পারলে বাকি ক্লাসের টাকা ফেরত দেব। আপনার বা আমার কোনো সমস্যা হলে কারণ যাচাই করে আপনার দিন বাড়ানো হতে পারে।'],
      ['বৃষ্টি হলে?', 'বৃষ্টিতেও ক্লাস চলবে। রাস্তায় পানি জমলে বা ঝড় হলে বিনা খরচে সময় বদলানো হবে।'],
      ['নারীরা কি শিখতে পারেন?', 'হ্যাঁ। প্রথম ক্লাসে পরিবারের একজন সবসময় সঙ্গে থাকতে পারেন, দিনের আলোয় সময় বেছে নিতে পারেন, ক্লাসের সময় পরিবারকে লাইভ লোকেশন শেয়ার করতে পারেন, আর চাইলে আগেই WhatsApp-এ আমার NID ও ড্রাইভিং লাইসেন্স দেখতে পারেন।'],
      ['পরিবারের কেউ কি সঙ্গে থাকতে পারেন?', 'পরিবারের একজন কিছু ক্লাসে সঙ্গে থাকতে পারেন, তবে সব ক্লাসে নয়। নারীরা প্রথম ক্লাসে সবসময় একজনকে আনতে পারেন।'],
      ['কিস্তিতে কি টাকা দেওয়া যায়?', 'হ্যাঁ। একাধিক ঘণ্টার প্যাকেজ একবারে, অথবা প্রথম ক্লাসের আগে চুক্তির সময় ৫০% এবং চতুর্থ ক্লাসের আগে ৫০%, নগদ, বিকাশ বা ব্যাংক ট্রান্সফারে দেওয়া যায়।'],
    ],
  },
  close: {
    title: 'নিজের গাড়ির ড্রাইভিং সিটে বসতে প্রস্তুত?',
    sub: `আপনার গেটে একটি ট্রায়াল ক্লাস দিয়ে শুরু করুন। ${num('bn', d)} দিনের মধ্যে প্যাকেজ নিলে ফি বাদ যাবে।`,
    cta: 'ট্রায়াল ক্লাস বুক করুন',
    callback: 'WhatsApp-এ কল ব্যাক চান',
  },
  footer: { bio: 'ঢাকায় নিজের গাড়িতে, নিজের পছন্দের সময়ে একান্ত ড্রাইভিং ক্লাস। শেখান আহনাফ আকবর: ৭ বছরের ড্রাইভিং, কোনো গুরুতর দুর্ঘটনা নেই।', coverage: 'গুলশান, বনানী, মহাখালী, ঢাকা ক্যান্টনমেন্ট, ধানমন্ডি', sessions: 'সুবিধামতো সময়, ভোর ৫–৭টা সুপারিশকৃত', terms: 'নিরাপত্তা ও দায়বদ্ধতার শর্তাবলি' },
  modal: {
    note: 'আপনার সুবিধামতো যেকোনো সময়ে ক্লাস হয়। ভোর ৫–৭টা সবচেয়ে নিরাপদ: রাস্তা প্রায় ফাঁকা থাকে।',
    area: 'এলাকা', car: 'গাড়ির ধরন', time: 'পছন্দের শুরুর সময়', optional: '(ঐচ্ছিক)', none: 'কোনো পছন্দ নেই', close: 'বন্ধ করুন', submit: 'WhatsApp-এ এগিয়ে যান',
    areas: ['গুলশান', 'বনানী', 'মহাখালী', 'ঢাকা ক্যান্টনমেন্ট', 'ধানমন্ডি'],
    cars: ['অটোমেটিক সেডান', 'অটোমেটিক SUV', 'ম্যানুয়াল'],
    times: ['ভোর ৫:০০', 'ভোর ৫:৩০', 'সকাল ৬:০০', 'অন্য সময় (WhatsApp-এ ঠিক করব)'],
  },
  steps: {
    title: 'মেসেজ করার পর কী হয়',
    n: (i: number) => num('bn', i),
    items: [
      ['সময় ঠিক করি', 'আপনার এলাকা, গাড়ি আর সুবিধামতো সময় WhatsApp-এ জানান।'],
      ['আপনার গেটে আসি', 'শুরুর আগে আপনি আমার NID ও ড্রাইভিং লাইসেন্স দেখেন।'],
      ['স্বাক্ষর ও পেমেন্ট', 'আমরা দুজনে নিরাপত্তা চুক্তিতে স্বাক্ষর করি, আর আপনি ট্রায়াল ক্লাসের ফি দেন।'],
      ['আপনি চালান', 'নিজের গাড়িতে ৯০ মিনিট চালানোর পর কোথায় উন্নতি দরকার তা বলে দিই। তারপর প্যাকেজ নেবেন কি না, সিদ্ধান্ত আপনার।'],
    ],
  },
  teaser: { title: 'শুরু করার তিনটি উপায়', more: 'প্যাকেজের পুরো বিবরণ দেখুন' },
  pkgPage: { h1: 'প্যাকেজ ও মূল্য', sub: 'প্রতিটি ক্লাস ৯০ মিনিট, একান্তে, আপনার নিজের গাড়িতে, আপনার পছন্দের সময়ে আপনার গেট থেকে শুরু। ভোর ৫–৭টা সুপারিশকৃত।', back: '← হোমে ফিরুন' },
  terms: {
    h1: 'নিরাপত্তা ও দায়বদ্ধতার শর্তাবলি',
    sub: 'প্রথম ক্লাসের আগে আমরা দুজনে যে চুক্তিতে স্বাক্ষর করি, তার মূল বিষয়গুলো। পুরো কপির জন্য WhatsApp-এ জানান।',
    groups: [
      ['প্রথম ক্লাসের আগে', [
        'পাবলিক রাস্তায় চালাতে বৈধ BRTA লার্নার পারমিট বা ড্রাইভিং লাইসেন্স থাকতে হবে। না থাকলে পারমিট আসা পর্যন্ত ক্লাস ব্যক্তিগত বা গেটওয়ালা গলিতেই হবে।',
        'আপনার গাড়ি চলার উপযোগী হতে হবে: বৈধ রেজিস্ট্রেশন, ট্যাক্স টোকেন, ফিটনেস সার্টিফিকেট ও ইন্স্যুরেন্স, আর ক্লাসের জন্য যথেষ্ট জ্বালানি।',
        'আমরা দুজনে চুক্তিতে স্বাক্ষর করি, এবং আপনি আমার NID ও ড্রাইভিং লাইসেন্স দেখেন।',
      ]],
      ['ক্লাস চলাকালীন', [
        'নতুনরা কম ট্রাফিকের সময়ে শান্ত আবাসিক রাস্তায় শুরু করেন, তারপর মেইন রোড ও পার্কিংয়ে যান।',
        'আমার মুখের নির্দেশনা সঙ্গে সঙ্গে মানতে হবে। জরুরি অবস্থায় আমি হ্যান্ডব্রেক টানতে বা স্টিয়ারিংয়ে সাহায্য করতে পারি।',
        'দুপক্ষের নিরাপত্তা ও রিভিউয়ের জন্য প্রতিটি ক্লাস রোড ক্যামেরায় রেকর্ড হয়, গাড়ির ভেতরের ভিডিও ও শব্দও রেকর্ড করা হয়। ফুটেজ গোপন থাকে এবং আপনার লিখিত অনুমতি ছাড়া কখনো প্রকাশ করা হয় না।',
      ]],
      ['দায়িত্ব কার', [
        'ড্রাইভিং শেখায় কিছু ঝুঁকি থাকে, এবং গাড়ি চালান আপনি নিজেই।',
        'ক্লাসের সময় আপনার গাড়ি বা অন্যের ক্ষতির দায় আপনার, যদি না তা আমার গুরুতর অবহেলায় ঘটে।',
        'আপনি চালানোর সময় ট্রাফিক জরিমানা হলে তা আপনাকেই দিতে হবে।',
      ]],
      ['পেমেন্ট', [
        'ট্রায়াল ক্লাস: ক্লাস শুরুর আগে পরিশোধ।',
        'প্যাকেজ: পুরো টাকা একবারে, অথবা প্রথম ক্লাসের আগে ৫০% ও চতুর্থ ক্লাসের আগে ৫০%। নগদ, বিকাশ বা ব্যাংক ট্রান্সফার।',
        `প্রথম ক্লাস থেকে Core-এর সব ক্লাস ${num('bn', valid)} দিনের মধ্যে, আর VIP-এর সব ক্লাস ${num('bn', vipValid)} দিনের মধ্যে শেষ করতে হবে।`,
        'টাকা ফেরত দেওয়া হয় না। তবে আমি আপনার ক্লাস শেষ করতে না পারলে বাকি ক্লাসের টাকা ফেরত দেব। আপনার বা আমার কোনো সমস্যা হলে কারণ যাচাই করে দিন বাড়ানো হতে পারে।',
      ]],
      ['সময় ও সময় পরিবর্তন', [
        'ক্লাস ঠিক সময়ে শুরু হয়। আপনি দেরি করলে সেই সময় ক্লাস থেকে কাটা যাবে।',
        `অন্তত ${num('bn', resched)} ঘণ্টা আগে জানালে আমাদের যে কেউ বিনা খরচে সময় বদলাতে পারি।`,
        'বৃষ্টিতেও ক্লাস চলবে। রাস্তায় পানি জমলে বা ঝড় হলে বিনা খরচে সময় বদলানো হবে।',
      ]],
    ] as [string, string[]][],
  },
  bar: 'ট্রায়াল ক্লাস বুক করুন',
  wa: {
    diagnostic: (p: string) => `আসসালামু আলাইকুম আহনাফ ভাই, আমি একটি ট্রায়াল ক্লাস (${p}) বুক করতে চাই।`,
    general: 'আসসালামু আলাইকুম আহনাফ ভাই, ঢাকায় ব্যক্তিগত ড্রাইভিং ক্লাস সম্পর্কে জানতে চাই।',
    callback: 'আসসালামু আলাইকুম আহনাফ ভাই, ড্রাইভিং ক্লাস নিয়ে কথা বলতে আমাকে একটু কল দেবেন?',
    pkg: (name: string, p: string, dur: string) => `আসসালামু আলাইকুম আহনাফ ভাই, আমি বুক করতে চাই: ${name} (${p}, ${dur})।`,
    area: 'এলাকা', car: 'গাড়ি', time: 'পছন্দের সময়',
  },
}

export const copy = { en, bn }
export type Copy = typeof en
