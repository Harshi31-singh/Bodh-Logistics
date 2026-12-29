export const TRANSPORT_MODES = [
  {
    id: 'air-freight',
    name: 'Air Freight',
    icon: 'plane',
    tagline: 'Fastest option for time-sensitive cargo',
    description:
      'Air freight suits urgent consignments, high-value goods and shipments where speed matters more than unit cost. Pricing is calculated on chargeable weight, so compact cargo benefits most.',
    items: [
      'International air cargo',
      'Express air shipping',
      'Time-sensitive shipments',
      'Commercial air freight',
      'International parcel transportation',
    ],
  },
  {
    id: 'sea-freight',
    name: 'Sea Freight',
    icon: 'ship',
    tagline: 'Built for volume and heavy cargo',
    description:
      'Sea freight is the practical choice for large volumes, heavy machinery and cargo that is not date-critical. Full container and shared container options are quoted against the actual route.',
    items: [
      'International sea cargo',
      'Full Container Load (FCL)',
      'Less than Container Load (LCL)',
      'Bulk cargo transportation',
      'Commercial goods shipping',
    ],
  },
  {
    id: 'road-transport',
    name: 'Road Transportation',
    icon: 'truck',
    tagline: 'Cross-border corridors where they run',
    description:
      'Road movement is used on land corridors — Nepal, Bhutan and Bangladesh among them — and for regional collection within India before an international leg. Availability depends on the border crossing.',
    items: [
      'Cross-border road freight',
      'International cargo by road',
      'Regional transportation',
      'Commercial goods movement',
    ],
  },
  {
    id: 'cargo-freight',
    name: 'Cargo & Freight Services',
    icon: 'package',
    tagline: 'End-to-end handling for commercial cargo',
    description:
      'Beyond a single transport leg, we coordinate receiving, consolidation, documentation checks and handover, so a commercial shipment moves as one planned movement instead of disconnected bookings.',
    items: [
      'International cargo handling',
      'Commercial cargo',
      'Bulk shipment solutions',
      'Import and export logistics',
      'Customised transportation solutions',
    ],
  },
];

export const MODE_NOTE =
  'Transport modes are service options, not entitlements. The mode offered for your shipment depends on the route, the cargo type and operational availability at the time of booking.';