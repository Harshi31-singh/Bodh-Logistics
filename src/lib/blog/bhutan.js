// Bhutan-focused content used by the homepage sections, the shopping pillar page
// and the delivery coverage page. Everything here describes enquiry-based service:
// no route, price or delivery promise is made without a written confirmation.

export const BHUTAN_POSITIONING =
  'Shop from India. Source from Indian factories. Get it delivered to Bhutan.';

// Customer-intent questions, answered plainly. Used as an on-page FAQ block so the
// phrases appear inside real answers rather than as a keyword list.
export const SHOPPING_INTENTS = [
  {
    q: 'How to buy products from India in Bhutan',
    a: 'Send us the product link, the quantity, the size and the colour you want. We confirm that the seller delivers to our India warehouse, send you a purchase quotation, and buy only after you approve it. The parcel is received and checked in India before it moves towards Bhutan.',
  },
  {
    q: 'How to order from Indian websites in Bhutan',
    a: 'You do not need an Indian address or an Indian card. Share the links from any Indian shopping website and our team places the order on your behalf, records the purchase against your request reference, and keeps the invoice with your shipment documents.',
  },
  {
    q: 'Indian shopping websites that deliver to Bhutan',
    a: 'Many Indian marketplaces and brand stores do not ship to Bhutan directly, or quote international courier rates per parcel. We receive those orders at our India warehouse instead, combine eligible parcels, and arrange the movement to Bhutan as one consignment.',
  },
  {
    q: 'How to get Amazon India products in Bhutan',
    a: 'Amazon India orders are placed for delivery to our India warehouse address. Once the items arrive we verify them against your list, remove or consolidate outer packaging where appropriate, and forward the consignment to Bhutan. We are an independent service and not affiliated with Amazon.',
  },
  {
    q: 'How to buy from Flipkart in Bhutan',
    a: 'The same process applies: share the Flipkart product links, we confirm the seller and the price, quote you in writing, and purchase after approval. Sellers who do not deliver to our warehouse state are flagged at quotation stage rather than after payment.',
  },
  {
    q: 'How to import products from India to Bhutan',
    a: 'Imports move by road through the Phuentsholing corridor or by air to Paro. The documentation depends on the commodity and the value, so we confirm the required papers with you during quotation and before dispatch — not after the cargo has left.',
  },
  {
    q: 'Best way to shop from India in Bhutan',
    a: 'For a single small item, a consolidated parcel keeps the cost proportionate. For several items from different stores, one shopping request with multiple product rows is simpler than separate orders, because everything is received, checked and forwarded together.',
  },
  {
    q: 'Get products delivered from India to Bhutan',
    a: 'Delivery is confirmed per consignment: we agree the receiving town, the contact person and the handover arrangement before dispatch. Thimphu, Phuentsholing, Paro, Gelephu, Punakha and Samdrup Jongkhar are the towns we plan coverage around.',
  },
  {
    q: 'Buy online from India while living in Bhutan',
    a: 'You can keep shopping from the Indian sites you already know. What changes is the delivery address: your purchases are collected in India, checked, and forwarded to you in Bhutan with a reference number you can track.',
  },
  {
    q: 'Affordable shopping from India to Bhutan',
    a: 'Cost is driven by weight, volume, mode and how many parcels are combined. Consolidating purchases from several stores into one movement is usually the single biggest saving, which is why we quote per consignment rather than per item.',
  },
];

// Popular Indian platforms customers ask about. Independent service — no affiliation
// with any marketplace is claimed.
export const SHOPPING_PLATFORMS = [
  {
    id: 'amazon-india',
    name: 'Amazon India',
    tagline: 'Electronics, books, kitchen and everyday essentials',
    popular: ['Mobile accessories and small electronics', 'Books and stationery', 'Kitchen and homeware', 'Spare parts and tools'],
    steps: [
      'Send the product link exactly as it appears on the listing.',
      'We check the seller, the price and delivery to our India warehouse.',
      'You approve the written quotation before the order is placed.',
      'The item is received, checked and added to your consignment.',
    ],
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    tagline: 'Appliances, mobiles, fashion and home products',
    popular: ['Large and small appliances', 'Mobiles and accessories', 'Fashion and footwear', 'Home and furniture'],
    steps: [
      'Share the listing link and any size, colour or model detail.',
      'We confirm the seller delivers to our warehouse state.',
      'Quotation issued with the purchase price and service scope.',
      'Purchase made after approval; invoice kept with your documents.',
    ],
  },
  {
    id: 'myntra',
    name: 'Myntra',
    tagline: 'Apparel, footwear and fashion accessories',
    popular: ['Clothing and ethnic wear', 'Footwear and bags', 'Accessories and jewellery', 'Sportswear'],
    steps: [
      'List each item with its size and colour — fashion returns are hard to reverse.',
      'We verify stock at the time of quoting, because sizes move quickly.',
      'Approved items are bought together to reduce handling.',
      'Tags and packaging are kept so a return stays possible where the seller allows it.',
    ],
  },
  {
    id: 'meesho',
    name: 'Meesho',
    tagline: 'Value shopping, reseller quantities and household goods',
    popular: ['Household and kitchen items', 'Value fashion', 'Small accessories', 'Bulk reseller orders'],
    steps: [
      'Share the links or a shortlist of the items you are considering.',
      'Because seller quality varies, we confirm the seller before quoting.',
      'Larger quantities are quoted as one procurement, not many small orders.',
      'Consolidated forwarding keeps the per-item freight share low.',
    ],
  },
  {
    id: 'ajio',
    name: 'Ajio',
    tagline: 'Fashion, footwear and lifestyle brands',
    popular: ['Branded apparel', 'Footwear', 'Bags and accessories', 'Seasonal collections'],
    steps: [
      'Send the product link with size and colour for each line.',
      'We confirm availability and any brand-specific dispatch delay.',
      'Quotation covers the purchase and the forwarding service separately.',
      'Items are checked for the correct size and colour before dispatch.',
    ],
  },
];

// Towns the India to Bhutan service is planned around. Each entry states how the
// consignment reaches the town so no two entries read the same.
export const BHUTAN_LOCATIONS = [
  {
    city: 'Thimphu',
    region: 'Thimphu Dzongkhag',
    gateway: 'Road via Phuentsholing',
    note: 'The capital is the most common receiving point for consolidated shopping parcels and small commercial consignments. Handover is agreed with a named contact in the city before dispatch.',
    cargo: ['Shopping parcels', 'Office and IT supplies', 'Retail stock replenishment'],
  },
  {
    city: 'Phuentsholing',
    region: 'Chukha Dzongkhag',
    gateway: 'Border town — India side Jaigaon',
    note: 'The main overland gateway into Bhutan. Consignments can be handed over at the border for customers who clear and collect locally, which usually removes an inland leg.',
    cargo: ['Bulk and wholesale cargo', 'Construction materials', 'Consolidated parcels'],
  },
  {
    city: 'Paro',
    region: 'Paro Dzongkhag',
    gateway: 'Road, or air to Paro airport',
    note: 'Air movement is quoted when the cargo is urgent or time-sensitive; otherwise the road route through Phuentsholing is used. Airport-to-door arrangements are confirmed in writing.',
    cargo: ['Urgent parcels', 'Samples', 'High-value goods'],
  },
  {
    city: 'Gelephu',
    region: 'Sarpang Dzongkhag',
    gateway: 'Road via the southern border',
    note: 'A southern entry point that suits cargo moving to central Bhutan. Weight and volume limits for the inland leg are confirmed before the quotation is issued.',
    cargo: ['Commercial cargo', 'Building supplies', 'Household goods'],
  },
  {
    city: 'Punakha',
    region: 'Punakha Dzongkhag',
    gateway: 'Road via Phuentsholing and Thimphu',
    note: 'Served as an inland delivery beyond the border. Because the distance is longer, consolidating several parcels into one movement matters more here than on the border towns.',
    cargo: ['Household items', 'Hotel and hospitality supplies', 'Personal shopping'],
  },
  {
    city: 'Samdrup Jongkhar',
    region: 'Samdrup Jongkhar Dzongkhag',
    gateway: 'Road via the eastern border',
    note: 'The eastern corridor is quoted per consignment, since the routing differs from the western gateway. Share the receiving address and we confirm the arrangement before dispatch.',
    cargo: ['Trade goods', 'Equipment spares', 'Mixed consignments'],
  },
];

export const BHUTAN_FAQS = [
  {
    q: 'Do you deliver to Bhutan from India?',
    a: 'We accept India to Bhutan requests for shopping, sourcing and cargo, and we confirm each consignment in writing before dispatch. Coverage is planned around Thimphu, Phuentsholing, Paro, Gelephu, Punakha and Samdrup Jongkhar — tell us your town and we will confirm feasibility rather than assume it.',
  },
  {
    q: 'Can I buy from Indian websites that do not ship to Bhutan?',
    a: 'Yes. The order is placed for delivery to our India warehouse rather than to Bhutan. We receive it, check it against your list and forward it on, so the seller only ever ships domestically inside India.',
  },
  {
    q: 'How long does shipping from India to Bhutan take?',
    a: 'Transit depends on the mode, the border queue and the receiving town, so we state an expected window in your quotation instead of publishing a fixed number. Air to Paro is faster than road via Phuentsholing, and consolidation adds a short holding period.',
  },
  {
    q: 'What documents are needed to import into Bhutan?',
    a: 'It depends on the commodity and the value. We confirm the required documents during quotation — for example the invoice, packing list and any commodity-specific permit — so nothing is discovered at the border.',
  },
  {
    q: 'Can businesses in Bhutan buy wholesale from Indian factories?',
    a: 'Yes. Share the specification, quantity and target budget; we identify manufacturers, collect supplier quotations and coordinate procurement, then arrange the movement into Bhutan as commercial cargo.',
  },
  {
    q: 'Is there a minimum order for Bhutan deliveries?',
    a: 'There is no fixed item minimum. Small parcels are usually consolidated with other cargo so the freight cost stays proportionate, and the quotation tells you which option applies to your consignment.',
  },
];