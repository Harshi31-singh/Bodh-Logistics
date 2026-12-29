const TONES = {
  blue: 'bg-blue-50 text-blue-700',
  amber: 'bg-amber-50 text-amber-700',
  purple: 'bg-purple-50 text-purple-700',
  green: 'bg-emerald-50 text-emerald-700',
  red: 'bg-red-50 text-red-700',
  gray: 'bg-brand-navy/5 text-brand-navy/60',
  orange: 'bg-brand-orange/12 text-brand-orange',
};

export const STATUS_TONE = {
  new: 'blue',
  under_review: 'amber',
  contacted: 'orange',
  quoted: 'purple',
  approved: 'green',
  in_progress: 'blue',
  completed: 'green',
  cancelled: 'red',
  draft: 'gray',
  sent: 'blue',
  rejected: 'red',
  booked: 'blue',
  picked_up: 'blue',
  in_warehouse: 'amber',
  processing: 'amber',
  dispatched: 'purple',
  in_transit: 'purple',
  arrived: 'green',
  out_for_delivery: 'green',
  delivered: 'green',
  confirmed: 'green',
  proposed: 'amber',
};

export default function StatusBadge({ status, label }) {
  const tone = TONES[STATUS_TONE[status] || 'gray'];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-body text-[11px] font-semibold ${tone}`}>
      {label || status}
    </span>
  );
}