// Curated route landing pages. Only routes we can genuinely describe are published
// here — no auto-generated pages. Availability is stated as "to be confirmed" because
// no corridor is admin-confirmed yet.
export const ROUTE_PAGES = {
  usa: {
    from: 'India',
    to: 'United States',
    code: 'US',
    path: '/shipping-from-india-to-usa',
    title: 'Shipping from India to the USA | Bodh Logistics',
    description:
      'Ship products, furniture, textiles and commercial cargo from India to the United States. Request air or sea freight quotes and route availability from Bodh Logistics.',
    h1: 'Shipping from India to the United States',
    intro:
      'The India to USA corridor is one of the busiest lanes we receive enquiries for — from a single parcel of Indian home decor to palletised furniture and commercial consignments. Air freight is used when the shipment is small and urgent; sea freight when the volume, weight or budget calls for it.',
    modes: ['Air freight to major US gateways', 'Sea freight — FCL and LCL', 'Warehouse consolidation in India before dispatch'],
    cargo: ['Furniture and home decor', 'Apparel, textiles and furnishings', 'Handicrafts and gifting', 'Industrial spares and components'],
    customs:
      'US import requirements depend on the commodity, the value and the importer of record. We confirm the documents your shipment needs during quotation rather than at dispatch.',
    faqs: [
      { q: 'Can I ship both shopping purchases and bulk cargo in one movement?', a: 'Yes, where consolidation is operationally possible. Parcels bought on your behalf are received at our India warehouse and combined with other cargo into one international shipment.' },
      { q: 'Do you quote door-to-door to the USA?', a: 'Door-to-door is quoted where the receiving address and the service coverage allow it. Otherwise we quote to the nearest gateway and tell you clearly what is included.' },
      { q: 'How long does India to USA shipping take?', a: 'Transit time depends on the mode, the gateway and customs clearance. We state the expected transit window in your quotation — we do not publish a fixed number that we cannot hold to.' },
    ],
  },
  uk: {
    from: 'India',
    to: 'United Kingdom',
    code: 'GB',
    path: '/shipping-from-india-to-uk',
    title: 'Shipping from India to the UK | Bodh Logistics',
    description:
      'International shipping from India to the United Kingdom — air freight, sea freight and consolidated cargo with documented quotations from Bodh Logistics.',
    h1: 'Shipping from India to the United Kingdom',
    intro:
      'Indian textiles, furniture and homeware are in steady demand across the UK, and the lane also carries commercial cargo for retailers and importers. Air freight covers urgent consignments; sea freight keeps landed cost sensible for volume.',
    modes: ['Air freight to UK airports', 'Sea freight — FCL and LCL', 'Consolidation of multiple purchases'],
    cargo: ['Textiles and garments', 'Furniture and homeware', 'Ayurvedic and personal care products', 'Engineering components'],
    customs:
      'Food, cosmetics and plant-based products carry additional UK import conditions. We flag these during quotation and confirm the documentation required before booking.',
    faqs: [
      { q: 'Can you buy from Indian online stores and ship to the UK?', a: 'Yes. Send the product links; we check availability and price, quote first, buy on your behalf and ship from our India warehouse once you approve.' },
      { q: 'Is sea freight cheaper than air for the UK?', a: 'Usually for large or heavy cargo, yes. For small parcels the difference narrows once handling is included, which is why we compare both before quoting.' },
      { q: 'Do you handle the export paperwork from India?', a: 'We coordinate the export documentation required for your commodity and destination, and confirm what the importer must provide.' },
    ],
  },
  nepal: {
    from: 'India',
    to: 'Nepal',
    code: 'NP',
    path: '/shipping-from-india-to-nepal',
    title: 'Shipping from India to Nepal | Bodh Logistics',
    description:
      'Road and air cargo from India to Nepal. Cross-border freight, FMCG, garments and machinery spares with documented route confirmation from Bodh Logistics.',
    h1: 'Shipping from India to Nepal',
    intro:
      'Nepal is served overland through the India–Nepal border corridors as well as by air to Kathmandu. The overland option suits regular commercial cargo; air suits urgent or high-value consignments that cannot wait for a border queue.',
    modes: ['Cross-border road freight', 'Air freight to Kathmandu', 'Consolidated commercial cargo'],
    cargo: ['FMCG and packaged goods', 'Garments and textiles', 'Machinery and spare parts', 'Household and construction goods'],
    customs:
      'India–Nepal movement involves transit and border documentation on both sides. We confirm the applicable paperwork and the border crossing for your cargo before quoting.',
    faqs: [
      { q: 'Which border crossings do you use for Nepal?', a: 'The crossing is selected per shipment based on cargo type, destination city and current border conditions. Your quotation names the route being quoted.' },
      { q: 'Can I ship personal purchases to Nepal?', a: 'Yes — shopping purchases can be received at our warehouse and moved onward to Nepal, subject to the same documentation checks as commercial cargo.' },
      { q: 'Do you deliver beyond Kathmandu?', a: 'Inland delivery is quoted where coverage allows. Otherwise the shipment is handed over at a named point and we tell you exactly where responsibility transfers.' },
    ],
  },
  bhutan: {
    from: 'India',
    to: 'Bhutan',
    code: 'BT',
    path: '/shipping-from-india-to-bhutan',
    title: 'Shipping from India to Bhutan | Bodh Logistics',
    description:
      'India to Bhutan cargo by road and air — construction materials, FMCG, garments and machinery spares with route confirmation from Bodh Logistics.',
    h1: 'Shipping from India to Bhutan',
    intro:
      'Bhutan is reached overland via the Phuentsholing corridor and by air to Paro. Volumes are smaller than on larger lanes, so the practical question is usually the border documentation and the receiving arrangement rather than the transport mode.',
    modes: ['Road freight via Phuentsholing', 'Air freight to Paro', 'Consolidated cargo from our India warehouse'],
    cargo: ['Construction and building materials', 'FMCG and packaged goods', 'Garments and household items', 'Machinery and spares'],
    customs:
      'Bhutan import rules are specific about commodities and quantities. We confirm the documentation and any restricted-item conditions during quotation.',
    faqs: [
      { q: 'Do you also ship from Bhutan to India?', a: 'Yes. Reverse movement from Bhutan into India is accepted as an enquiry — see our Bhutan to India shipping route for what we need from you.' },
      { q: 'Can small consignments be shipped to Bhutan?', a: 'Yes. Small consignments are usually consolidated with other cargo to keep the cost proportionate.' },
      { q: 'Is road the only option for Bhutan?', a: 'No. Air freight to Paro is quoted when the cargo is urgent or when road conditions make overland movement impractical.' },
    ],
  },
  'bhutan-to-india': {
    from: 'Bhutan',
    to: 'India',
    code: 'BT',
    path: '/shipping-from-bhutan-to-india',
    title: 'Bhutan to India Shipping & Cargo | Bodh Logistics',
    description:
      'Bhutan to India shipping, cargo and product transportation. Cross-border logistics and customised Bhutan to India solutions from Bodh Logistics.',
    h1: 'Bhutan to India Shipping & Cargo',
    intro:
      'Bodh Logistics is not limited to India-origin shipments. Customers can raise requests to move products and goods from Bhutan into India — by road through the southern border corridors or by air where the cargo justifies it. Each movement is planned around the commodity, the destination state and the documentation the cargo requires.',
    modes: ['Cross-border road freight', 'Air cargo where applicable', 'Customised Bhutan to India solutions'],
    cargo: ['Handicrafts and artisan products', 'Herbal and agricultural products', 'Machinery, spares and equipment', 'Personal effects and household goods'],
    customs:
      'Movement into India is subject to Indian import rules for the commodity, including restrictions on plant and timber products. We confirm what applies to your cargo before quoting.',
    faqs: [
      { q: 'What is included in Bhutan to India shipping?', a: 'Pickup coordination in Bhutan, cross-border movement, documentation checks and delivery to the agreed destination in India — with the exact scope stated in your quotation.' },
      { q: 'Can I ship a one-off consignment rather than regular cargo?', a: 'Yes. Single consignments are accepted; for small volumes we look at consolidation to keep costs proportionate.' },
      { q: 'Do you handle both directions between India and Bhutan?', a: 'Yes. India to Bhutan and Bhutan to India are both accepted as enquiries, and the route structure is built to support either direction.' },
    ],
  },
  uae: {
    from: 'India',
    to: 'United Arab Emirates',
    code: 'AE',
    path: '/shipping-from-india-to-uae',
    title: 'Shipping from India to the UAE | Bodh Logistics',
    description:
      'India to UAE shipping by air and sea. Textiles, electronics, building materials and commercial cargo with documented quotations from Bodh Logistics.',
    h1: 'Shipping from India to the United Arab Emirates',
    intro:
      'The Gulf lane is short and well served, which makes it one of the more straightforward international movements from India. Air freight reaches Dubai and Sharjah quickly; sea freight is used for volume cargo and building materials.',
    modes: ['Air freight to Dubai and Sharjah', 'Sea freight — FCL and LCL', 'Consolidated commercial cargo'],
    cargo: ['Textiles and garments', 'Electronics and accessories', 'Building materials', 'Consumer and household goods'],
    customs:
      'UAE import requirements vary by emirate and commodity. We confirm labelling, documentation and any restricted-item conditions during quotation.',
    faqs: [
      { q: 'Is air or sea better for the UAE?', a: 'Air for urgent, light or high-value cargo; sea for heavy or bulky consignments where transit time is flexible.' },
      { q: 'Can you ship directly to a UAE business address?', a: 'Where delivery coverage allows, yes. Otherwise we quote to the port or airport and state the handover point clearly.' },
      { q: 'Do you support repeat shipments to the UAE?', a: 'Yes. Repeat movements can be quoted per consignment with the same reference structure so your records stay consistent.' },
    ],
  },
  canada: {
    from: 'India',
    to: 'Canada',
    code: 'CA',
    path: '/shipping-from-india-to-canada',
    title: 'Shipping from India to Canada | Bodh Logistics',
    description:
      'India to Canada freight — air cargo and sea freight for furniture, textiles and commercial goods, quoted and documented by Bodh Logistics.',
    h1: 'Shipping from India to Canada',
    intro:
      'Canada is a long-haul lane where mode choice changes both cost and timeline noticeably. Air freight suits urgent and smaller consignments; sea freight to the east or west coast is the practical option for furniture, textiles and palletised cargo.',
    modes: ['Air freight to Canadian gateways', 'Sea freight — FCL and LCL', 'Warehouse consolidation in India'],
    cargo: ['Furniture and home decor', 'Textiles and apparel', 'Auto parts and spares', 'Consumer goods'],
    customs:
      'Canadian import requirements depend on the commodity and the province of delivery. We confirm documentation and any restricted-goods conditions during quotation.',
    faqs: [
      { q: 'Can you consolidate several online purchases for Canada?', a: 'Yes. Parcels received at our India warehouse can be consolidated into one international shipment where the cargo allows it.' },
      { q: 'Do you quote inland delivery in Canada?', a: 'Where coverage allows. Otherwise the quotation names the gateway and the point at which responsibility transfers.' },
      { q: 'Are wood and plant-based products restricted?', a: 'They can be, depending on packaging and material. We flag this before booking so the shipment is not held at destination.' },
    ],
  },
  australia: {
    from: 'India',
    to: 'Australia',
    code: 'AU',
    path: '/shipping-from-india-to-australia',
    title: 'Shipping from India to Australia | Bodh Logistics',
    description:
      'India to Australia shipping by air and sea. Furniture, textiles and commercial cargo with biosecurity-aware documentation from Bodh Logistics.',
    h1: 'Shipping from India to Australia',
    intro:
      'Australia applies strict biosecurity controls, which makes packaging and material declarations as important as the transport mode. Air freight covers urgent cargo; sea freight is the norm for furniture and volume shipments.',
    modes: ['Air freight to Australian gateways', 'Sea freight — FCL and LCL', 'Consolidation and packaging review'],
    cargo: ['Furniture and homeware', 'Textiles and apparel', 'Machinery and spares', 'Handicrafts and decor'],
    customs:
      'Wood packaging, plant material and food items face Australian biosecurity inspection. We confirm the declarations and treatments required for your cargo before dispatch.',
    faqs: [
      { q: 'Why does packaging matter for Australia?', a: 'Because biosecurity inspection targets wood, soil and plant material. Using compliant packaging avoids delays and re-treatment costs at the border.' },
      { q: 'Can you ship furniture to Australia?', a: 'Yes, usually by sea. We confirm volume, packaging and the destination gateway in the quotation.' },
      { q: 'Do you handle inspection costs?', a: 'Inspection and treatment charges are raised by the authorities at destination. We tell you where these may apply so they are not a surprise.' },
    ],
  },
  singapore: {
    from: 'India',
    to: 'Singapore',
    code: 'SG',
    path: '/shipping-from-india-to-singapore',
    title: 'Shipping from India to Singapore | Bodh Logistics',
    description:
      'India to Singapore air and sea freight for electronics, apparel and commercial cargo. Documented quotations from Bodh Logistics.',
    h1: 'Shipping from India to Singapore',
    intro:
      'Singapore is a compact, high-frequency market and a regional transhipment hub. That makes it a practical lane for smaller commercial consignments and for cargo that later moves onward within Asia.',
    modes: ['Air freight to Singapore Changi', 'Sea freight — FCL and LCL', 'Consolidated commercial cargo'],
    cargo: ['Electronics and components', 'Apparel and textiles', 'Home decor', 'Industrial spares'],
    customs:
      'Singapore import documentation is commodity-specific. We confirm the paperwork required for your goods during quotation.',
    faqs: [
      { q: 'Can Singapore be used as a transhipment point?', a: 'Onward movement depends on the cargo and the final destination. Raise it as part of the enquiry and we will review feasibility.' },
      { q: 'Are small commercial shipments viable?', a: 'Yes, particularly by air or as consolidated sea cargo.' },
      { q: 'Do you ship personal purchases to Singapore?', a: 'Yes — shopping purchases can be received at our warehouse and moved onward to Singapore.' },
    ],
  },
  germany: {
    from: 'India',
    to: 'Germany',
    code: 'DE',
    path: '/shipping-from-india-to-germany',
    title: 'Shipping from India to Germany | Bodh Logistics',
    description:
      'India to Germany freight forwarding — air and sea cargo for machinery, auto components, textiles and industrial goods from Bodh Logistics.',
    h1: 'Shipping from India to Germany',
    intro:
      'Germany is a commercial and industrial lane as much as a consumer one. Machinery, auto components and engineering goods move alongside textiles and consumer products, and documentation discipline matters more than speed alone.',
    modes: ['Air freight to Frankfurt and other gateways', 'Sea freight to German ports', 'Consolidated industrial cargo'],
    cargo: ['Machinery and engineering goods', 'Auto components', 'Textiles and apparel', 'Industrial consumables'],
    customs:
      'EU import rules apply, including commodity classification and any CE or labelling requirements. We confirm what your cargo needs before booking.',
    faqs: [
      { q: 'Can you handle commercial invoices and packing lists?', a: 'We coordinate the export documentation from India and tell you what the importer must supply for EU clearance.' },
      { q: 'Is sea freight practical for machinery?', a: 'For heavy or oversized machinery it is usually the only sensible option. We confirm handling and securing requirements in the quotation.' },
      { q: 'Do you serve other EU destinations from Germany?', a: 'Onward movement within the EU depends on the cargo and the destination. It can be reviewed as part of your enquiry.' },
    ],
  },
  'saudi-arabia': {
    from: 'India',
    to: 'Saudi Arabia',
    code: 'SA',
    path: '/shipping-from-india-to-saudi-arabia',
    title: 'Shipping from India to Saudi Arabia | Bodh Logistics',
    description:
      'India to Saudi Arabia shipping by air and sea — textiles, construction materials, machinery spares and commercial cargo from Bodh Logistics.',
    h1: 'Shipping from India to Saudi Arabia',
    intro:
      'Saudi Arabia carries a mix of consumer and project cargo. Sea freight handles volume and building materials; air freight covers urgent spares and high-value consignments.',
    modes: ['Air freight to Riyadh, Jeddah and Dammam', 'Sea freight to Jeddah and Dammam', 'Consolidated commercial cargo'],
    cargo: ['Textiles and garments', 'Construction materials', 'Machinery spares', 'Consumer goods'],
    customs:
      'Saudi import requirements include commodity-specific approvals and documentation. We confirm the applicable conditions during quotation.',
    faqs: [
      { q: 'Do you ship project cargo to Saudi Arabia?', a: 'Oversized and project cargo can be reviewed. Share dimensions and weights and we will confirm what is feasible.' },
      { q: 'Which ports do you quote to?', a: 'Jeddah and Dammam are the usual sea gateways; the quotation names the exact port being used.' },
      { q: 'Is documentation more complex than other Gulf routes?', a: 'It can be, depending on the commodity. That is why we confirm requirements before booking rather than after.' },
    ],
  },
  qatar: {
    from: 'India',
    to: 'Qatar',
    code: 'QA',
    path: '/shipping-from-india-to-qatar',
    title: 'Shipping from India to Qatar | Bodh Logistics',
    description:
      'India to Qatar air and sea freight — building materials, textiles, project cargo and consumer goods quoted by Bodh Logistics.',
    h1: 'Shipping from India to Qatar',
    intro:
      'Qatar is a short Gulf lane served by air into Doha and sea into Hamad Port. Construction-linked cargo and consumer goods make up most of the enquiries, with air used for urgent spares.',
    modes: ['Air freight to Doha', 'Sea freight to Hamad Port', 'Consolidated cargo'],
    cargo: ['Building materials', 'Textiles and garments', 'Machinery spares', 'Consumer goods'],
    customs:
      'Qatar import requirements are commodity-specific. We confirm the documentation and any approvals needed before the shipment is booked.',
    faqs: [
      { q: 'Can you move oversized cargo to Qatar?', a: 'It can be reviewed on a case-by-case basis. Provide dimensions and weight so we can confirm feasibility.' },
      { q: 'Is air freight viable for building materials?', a: 'Rarely on cost grounds. Air is normally reserved for urgent spares and high-value items.' },
      { q: 'Do you offer consolidation for Qatar?', a: 'Yes, where the cargo and the route allow it. The quotation states whether consolidation is included.' },
    ],
  },
  malaysia: {
    from: 'India',
    to: 'Malaysia',
    code: 'MY',
    path: '/shipping-from-india-to-malaysia',
    title: 'Shipping from India to Malaysia | Bodh Logistics',
    description:
      'India to Malaysia shipping — air and sea freight for textiles, electronics and commercial cargo with documented quotations from Bodh Logistics.',
    h1: 'Shipping from India to Malaysia',
    intro:
      'Malaysia is a steady South-East Asian lane for textiles, electronics and consumer goods. Air freight to Kuala Lumpur and sea freight into Port Klang cover most requirements.',
    modes: ['Air freight to Kuala Lumpur', 'Sea freight to Port Klang', 'Consolidated cargo'],
    cargo: ['Textiles and apparel', 'Electronics and accessories', 'Home decor', 'Machinery spares'],
    customs:
      'Malaysian import documentation depends on the commodity. We confirm the requirements for your goods during quotation.',
    faqs: [
      { q: 'Do you ship to East Malaysia?', a: 'Coverage beyond the peninsula depends on the receiving arrangement. Raise it in your enquiry and we will confirm.' },
      { q: 'Can I combine purchases from several Indian stores?', a: 'Yes — multiple parcels can be consolidated at our India warehouse where the cargo allows.' },
      { q: 'How is pricing calculated?', a: 'On chargeable weight for air and on volume or container utilisation for sea, stated in your quotation.' },
    ],
  },
  'south-africa': {
    from: 'India',
    to: 'South Africa',
    code: 'ZA',
    path: '/shipping-from-india-to-south-africa',
    title: 'Shipping from India to South Africa | Bodh Logistics',
    description:
      'India to South Africa freight — air and sea cargo for textiles, machinery, auto parts and consumer goods from Bodh Logistics.',
    h1: 'Shipping from India to South Africa',
    intro:
      'South Africa is a long-haul lane where sea freight dominates for volume and air freight is used for urgent or high-value consignments. Johannesburg and Durban are the usual gateways.',
    modes: ['Air freight to Johannesburg', 'Sea freight to Durban', 'Consolidated commercial cargo'],
    cargo: ['Textiles and apparel', 'Machinery and spares', 'Auto parts', 'Consumer goods'],
    customs:
      'South African import requirements vary by commodity. We confirm documentation and any permit conditions during quotation.',
    faqs: [
      { q: 'Is sea freight the default for South Africa?', a: 'For volume and heavy cargo, yes. Air is quoted when the timeline or the cargo value justifies it.' },
      { q: 'Do you deliver inland from Durban?', a: 'Where coverage allows. Otherwise the quotation names the gateway and the handover point.' },
      { q: 'Can you handle repeat consignments?', a: 'Yes. Repeat movements keep the same reference structure so your records remain consistent.' },
    ],
  },
};

export const hasRoutePage = (slug) => Boolean(ROUTE_PAGES[slug]);