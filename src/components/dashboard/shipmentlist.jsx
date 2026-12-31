import { useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44client';
import TrackingTimeline from '@/components/tracking/trackingtimeline';
import StatusBadge from './statusbadge';
import { SHIPMENT_STATUS_LABELS } from '@/lib/blog/reference';

export default function ShipmentList({ shipments }) {
  const [openId, setOpenId] = useState(null);
  const [events, setEvents] = useState({});
  const [loading, setLoading] = useState(false);

  const toggle = async (shipment) => {
    if (openId === shipment.id) {
      setOpenId(null);
      return;
    }
    setOpenId(shipment.id);
    if (events[shipment.id]) return;
    setLoading(true);
    try {
      const response = await base44.functions.invoke('trackShipment', { reference: shipment.reference });
      setEvents((current) => ({ ...current, [shipment.id]: response.data?.events || [] }));
    } catch {
      setEvents((current) => ({ ...current, [shipment.id]: [] }));
    } finally {
      setLoading(false);
    }
  };

  if (!shipments.length) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-navy/15 bg-white/60 p-8 text-center">
        <p className="font-heading text-sm font-semibold text-brand-navy">No shipments yet</p>
        <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-brand-ink/55">
          Once a booking is confirmed against your request, the shipment and its milestones appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {shipments.map((shipment) => (
        <div key={shipment.id} className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white">
          <button
            type="button"
            onClick={() => toggle(shipment)}
            className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-medium text-brand-navy">{shipment.reference}</span>
                <StatusBadge
                  status={shipment.status}
                  label={SHIPMENT_STATUS_LABELS[shipment.status] || shipment.status}
                />
              </div>
              <p className="mt-1 font-body text-[12.5px] text-brand-ink/55">
                {shipment.origin || 'India'} → {shipment.destination_city ? `${shipment.destination_city}, ` : ''}
                {shipment.destination_country} · {shipment.mode}
              </p>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-brand-navy/35 transition-transform ${openId === shipment.id ? 'rotate-180' : ''}`}
            />
          </button>

          {openId === shipment.id ? (
            <div className="border-t border-brand-navy/8 bg-brand-grey/40 px-5 py-5">
              {loading && !events[shipment.id] ? (
                <div className="flex items-center gap-2 font-body text-[12px] text-brand-ink/50">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading milestones…
                </div>
              ) : (
                <TrackingTimeline events={events[shipment.id] || []} currentStatus={shipment.status} />
              )}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}