export const IMAGES = {
  hero: 'https://media.base44.com/images/public/6aea0a41e416eb89628045a4/8cb2887a7_generated_628fdeb1.png',
  shop: 'https://media.base44.com/images/public/6aea0a41e416eb89628045a4/7398b6311_generated_52e83978.png',
  sourcing: 'https://media.base44.com/images/public/6aea0a41e416eb89628045a4/13ffcd0f0_generated_2fb8b0e7.png',
  freight: 'https://media.base44.com/images/public/6aea0a41e416eb89628045a4/558f15a26_generated_6b2d69ab.png',
  warehouse: 'https://media.base44.com/images/public/6aea0a41e416eb89628045a4/947b66228_generated_78a03ee9.png',
};

export const CONTACT = {
  email: 'hello@bodhlogistics.com',
  phone: '+91 97317 33771',
  address: 'Registered office details to be confirmed',
  hours: 'Monday to Saturday · 09:30 – 18:30 IST',
};

export const SERVICE_PHRASES = [
  'Shop from India.',
  'Source from Indian Factories.',
  'Ship Across Borders.',
];

export const SERVICES = [
  {
    slug: 'shop-from-india',
    name: 'Shop From India',
    eyebrow: 'Vertical 01',
    short:
      'Purchase products from Indian shopping websites and get assistance with international delivery.',
    long:
      'Send us the links. We review availability and pricing, quote before anything is purchased, buy the items on your behalf and receive them at our India warehouse before arranging the international leg.',
    image: IMAGES.shop,
    bullets: [
      'Submit product links from Indian online stores',
      'Receive a purchase quotation before we buy',
      'We receive and verify parcels at our India warehouse',
      'Consolidation and international delivery coordinated end to end',
    ],
  },
  {
    slug: 'factory-sourcing',
    name: 'Factory Sourcing',
    eyebrow: 'Vertical 02',
    short:
      'Connect with Indian manufacturers and source products for your business.',
    long:
      'Share your specification and volumes. We identify suitable Indian manufacturers, collect supplier quotations and coordinate procurement so your business buys with clarity instead of guesswork.',
    image: IMAGES.sourcing,
    bullets: [
      'Product specification and quantity review',
      'Manufacturer discovery and supplier quotations',
      'Proposal comparison before you approve',
      'Procurement coordination and logistics handoff',
    ],
  },
  {
    slug: 'international-logistics',
    name: 'International Logistics',
    eyebrow: 'Vertical 03',
    short:
      'Move your cargo from India to international destinations through coordinated logistics solutions.',
    long:
      'For cargo already in India, we assess route feasibility, present transport options and coordinate the movement to your destination with tracked milestones at every stage.',
    image: IMAGES.freight,
    bullets: [
      'Freight enquiry with cargo and route details',
      'Feasibility review and transport options',
      'Booking confirmation and dispatch coordination',
      'Milestone tracking through your account',
    ],
  },
];

export const BENEFITS = [
  {
    icon: 'layers',
    title: 'Integrated service experience',
    description:
      'Shopping, sourcing and freight run on one account, one request history and one support thread — not three disconnected vendors.',
  },
  {
    icon: 'link',
    title: 'Connected shopping and logistics',
    description:
      'Purchases received at our India warehouse can move directly into an international shipment without re-entering your details.',
  },
  {
    icon: 'search',
    title: 'Factory sourcing assistance',
    description:
      'Structured requirement intake and supplier quotation comparison, so bulk buying decisions are made on documented information.',
  },
  {
    icon: 'radar',
    title: 'Shipment visibility',
    description:
      'Milestone-based tracking updated by our operations team — from booking confirmation through to delivery at destination.',
  },
  {
    icon: 'headset',
    title: 'Centralised customer support',
    description:
      'One team handles questions about a purchase, a supplier quotation and a freight booking, with reference numbers that connect them.',
  },
  {
    icon: 'clipboard',
    title: 'Structured operations',
    description:
      'Every request has a reference, a status and a recorded next step, so nothing depends on an email thread being found again.',
  },
];

export const PROCESS = [
  { title: 'Choose a service', description: 'Shopping, factory sourcing or international logistics.' },
  { title: 'Submit your requirement', description: 'Product links, specifications or cargo details.' },
  { title: 'Receive a quotation', description: 'A documented quote with what is included.' },
  { title: 'Approve and confirm', description: 'You approve before any purchase or booking.' },
  { title: 'Processing and coordination', description: 'Purchase, procurement or booking handled by our team.' },
  { title: 'Shipping and tracking', description: 'Milestones recorded as the cargo moves.' },
  { title: 'Delivery', description: 'Arrival and delivery at your destination.' },
];

export const INDUSTRIES = [
  { icon: 'factory', name: 'Manufacturing', note: 'Inputs, spares and finished goods movement.' },
  { icon: 'store', name: 'Retail and wholesale', note: 'Assorted buying and consolidated dispatch.' },
  { icon: 'package', name: 'FMCG', note: 'Volume purchasing and scheduled movement.' },
  { icon: 'shirt', name: 'Apparel and lifestyle', note: 'Textiles, garments and accessories.' },
  { icon: 'cpu', name: 'Electronics', note: 'Careful handling and documented parcels.' },
  { icon: 'wrench', name: 'Industrial equipment', note: 'Heavy and oversized cargo enquiries.' },
  { icon: 'cog', name: 'Engineering products', note: 'Component sourcing and export.' },
  { icon: 'shopping-bag', name: 'Consumer goods', note: 'Personal and business purchases from India.' },
];

export const FAQS = [
  {
    q: 'How does shopping from India work?',
    a: 'You submit the product links, sizes, colours and quantities you want. Our team checks availability and pricing, sends you a purchase quotation, and only buys once you approve it. The items are received at our India warehouse before the international leg is arranged.',
  },
  {
    q: 'Can I submit several products in one request?',
    a: 'Yes. The shopping request form lets you add multiple product rows with their own links, quantities, sizes and colours, so one request can cover a whole basket.',
  },
  {
    q: 'Do you purchase from any Indian website?',
    a: 'We review each link for availability, seller reliability and delivery to our warehouse. If a specific seller cannot be served, we tell you before quoting rather than after.',
  },
  {
    q: 'How does factory sourcing differ from shopping?',
    a: 'Shopping is retail buying from Indian online stores. Factory sourcing is for business volumes — you share a product specification and quantity, and we identify manufacturers and collect supplier quotations for your approval.',
  },
  {
    q: 'Can I compare supplier quotations?',
    a: 'Yes. Sourcing quotations are recorded against your request so you can see the options we collected, the pricing and the terms before you approve procurement.',
  },
  {
    q: 'Can my parcels be consolidated?',
    a: 'Where operationally eligible, multiple parcels received at the warehouse can be combined into one international shipment. Consolidation depends on the destination, the cargo and the transport mode, and we confirm it before quoting freight.',
  },
  {
    q: 'How is my shipment tracked?',
    a: 'Every shipment has a reference number. Tracking milestones — booking confirmed, picked up, received at warehouse, dispatched, in transit, arrived, out for delivery, delivered — are recorded by our operations team and visible on the tracking page or in your dashboard.',
  },
  {
    q: 'What shipping documents are required?',
    a: 'Documentation depends on the destination country, the cargo and the transport mode. We confirm the required documents with you during quotation so nothing is assumed at dispatch.',
  },
  {
    q: 'How do payments work?',
    a: 'Quotations are issued and approved before work begins. You receive an invoice for the approved scope, and payment status is recorded against your request. Nothing is purchased or booked until the corresponding approval is in place.',
  },
  {
    q: 'Which countries do you serve?',
    a: 'Confirmed destination routes are listed on our Destinations page. Nepal and Bhutan are shown as proposed routes pending confirmation. If your country is not listed, send an enquiry and we will review feasibility.',
  },
];

export const DESTINATIONS = [
  {
    country: 'Nepal',
    code: 'NP',
    status: 'proposed',
    route: 'India → Nepal · surface corridors',
    services: ['Shop from India', 'Factory sourcing', 'International logistics'],
    locations: 'Kathmandu · Pokhara · Birgunj',
  },
  {
    country: 'Bhutan',
    code: 'BT',
    status: 'proposed',
    route: 'India → Bhutan · surface corridors',
    services: ['Shop from India', 'International logistics'],
    locations: 'Thimphu · Phuentsholing',
  },
];