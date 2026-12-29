import { CheckCircle2, Circle, MapPin } from 'lucide-react';
import { SHIPMENT_STATUS_LABELS, STATUS_LABELS } from '@/lib/blog/reference';

const ORDER = [
  'booked',
  'picked_up',
  'in_warehouse',
  'processing',
  'dispatched',
  'in_transit',
  'arrived',
  'out_for_delivery',
  'delivered',
];

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function TrackingTimeline({ events = [], currentStatus }) {
  const reachedIndex = ORDER.indexOf(currentStatus);
  const latestByStatus = {};
  events.forEach((event) => {
    if (!latestByStatus[event.status]) latestByStatus[event.status] = event;
  });

  return (
    <ol className="relative space-y-0">
      {ORDER.map((status, index) => {
        const reached = reachedIndex >= index;
        const event = latestByStatus[status];
        const isLast = index === ORDER.length - 1;
        return (
          <li key={status} className="relative flex gap-4 pb-7 last:pb-0">
            {!isLast ? (
              <span
                className={`absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px ${
                  reached ? 'bg-brand-royal/50' : 'bg-brand-navy/10'
                }`}
              />
            ) : null}
            <span className="relative z-10 mt-0.5 shrink-0">
              {reached ? (
                <CheckCircle2 className="h-[26px] w-[26px] rounded-full bg-white text-brand-royal" />
              ) : (
                <Circle className="h-[26px] w-[26px] rounded-full bg-white text-brand-navy/15" />
              )}
            </span>
            <div className="min-w-0 pt-0.5">
              <p
                className={`font-heading text-[13.5px] font-semibold ${
                  reached ? 'text-brand-navy' : 'text-brand-navy/35'
                }`}
              >
                {SHIPMENT_STATUS_LABELS[status]}
              </p>
              {event ? (
                <div className="mt-1 space-y-1">
                  <p className="font-body text-[12px] text-brand-ink/55">
                    {formatDate(event.event_date)}
                    {event.location ? (
                      <span className="inline-flex items-center gap-1 pl-2 text-brand-ink/45">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </span>
                    ) : null}
                  </p>
                  {event.note ? (
                    <p className="font-body text-[12px] leading-relaxed text-brand-ink/50">{event.note}</p>
                  ) : null}
                </div>
              ) : (
                <p className="mt-1 font-body text-[12px] text-brand-navy/25">
                  {reached ? 'Recorded' : 'Pending'}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function RequestStatusPill({ status }) {
  return (
    <span className="inline-flex items-center rounded-full bg-brand-navy/5 px-2.5 py-1 font-body text-[11px] font-semibold text-brand-navy">
      {STATUS_LABELS[status] || status}
    </span>
  );
}