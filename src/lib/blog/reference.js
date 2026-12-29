export function buildReference(prefix) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const entropy =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase();
  return `BODH-${prefix}-${stamp}${entropy}`;
}

export const REQUEST_PREFIX = {
  shopping: 'SHP',
  sourcing: 'SRC',
  logistics: 'FRT',
  contact: 'MSG',
  custom: 'REQ',
};

export const STATUS_LABELS = {
  new: 'New',
  under_review: 'Under review',
  contacted: 'Contacted',
  quoted: 'Quoted',
  approved: 'Approved',
  in_progress: 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const SHIPMENT_STATUS_LABELS = {
  booked: 'Booking confirmed',
  picked_up: 'Cargo picked up',
  in_warehouse: 'Received at warehouse',
  processing: 'Processing',
  dispatched: 'Dispatched',
  in_transit: 'In transit',
  arrived: 'Arrived at destination',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
};

export const SERVICE_LABELS = {
  shopping: 'Shop from India',
  sourcing: 'Factory Sourcing',
  logistics: 'International Logistics',
  contact: 'General enquiry',
  custom: 'Customised requirement',
};