import { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StatusBadge from '@/components/dashboard/StatusBadge';
import { useToast } from '@/components/ui/use-toast';
import { SHIPMENT_STATUS_LABELS } from '@/lib/blog/reference';

const inputClass =
  'h-10 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-[12.5px] text-brand-navy outline-none focus:border-brand-royal';

const STATUSES = [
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

export default function AdminShipments() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [form, setForm] = useState({ status: 'picked_up', location: '', note: '', event_date: '' });

  const load = useCallback(async () => {
    const page = await base44.entities.Shipment.filter({}, { sort: '-created_date', limit: 100 });
    setRows(page.items ?? page ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addMilestone = async (event, shipment) => {
    event.preventDefault();
    try {
      await base44.entities.TrackingEvent.create({
        shipment_reference: shipment.reference,
        status: form.status,
        location: form.location,
        note: form.note,
        event_date: form.event_date ? new Date(form.event_date).toISOString() : new Date().toISOString(),
      });
      await base44.entities.Shipment.update(shipment.id, { status: form.status });
      setForm({ status: 'picked_up', location: '', note: '', event_date: '' });
      setOpenId(null);
      await load();
      toast({ title: 'Milestone recorded' });
    } catch (error) {
      toast({ title: 'Could not record milestone', description: error.message, variant: 'destructive' });
    }
  };

  return (
    <div className="space-y-3">
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-brand-navy/15 bg-white/60 px-5 py-10 text-center font-body text-[12.5px] text-brand-ink/50">
          No shipments yet. Create one from a request.
        </p>
      ) : null}

      {rows.map((shipment) => (
        <div key={shipment.id} className="rounded-2xl border border-brand-navy/10 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11.5px] font-medium text-brand-navy">{shipment.reference}</span>
                <StatusBadge
                  status={shipment.status}
                  label={SHIPMENT_STATUS_LABELS[shipment.status] || shipment.status}
                />
              </div>
              <p className="mt-1 font-body text-[12px] text-brand-ink/55">
                {shipment.customer_email} · {shipment.origin} → {shipment.destination_country} · {shipment.mode}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenId(openId === shipment.id ? null : shipment.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-navy/15 px-3.5 py-2 font-body text-[11.5px] font-semibold text-brand-navy hover:bg-brand-grey"
            >
              <Plus className="h-3.5 w-3.5" />
              Add milestone
            </button>
          </div>

          {openId === shipment.id ? (
            <form onSubmit={(event) => addMilestone(event, shipment)} className="border-t border-brand-navy/8 bg-brand-grey/40 px-5 py-4">
              <div className="grid gap-2 sm:grid-cols-4">
                <select className={inputClass} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {SHIPMENT_STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
                <input
                  className={inputClass}
                  placeholder="Location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
                <input
                  className={inputClass}
                  placeholder="Note (optional)"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
                <input
                  className={inputClass}
                  type="datetime-local"
                  value={form.event_date}
                  onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                />
              </div>
              <button
                type="submit"
                className="mt-2 rounded-full bg-brand-navy px-4 py-2 font-body text-[11.5px] font-bold text-white"
              >
                Save milestone
              </button>
            </form>
          ) : null}
        </div>
      ))}
    </div>
  );
}