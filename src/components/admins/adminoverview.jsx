import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44client';
import StatGrid from '@/components/dashboard/statgrid';
import StatusBadge from '@/components/dashboard/statusbadge';
import { FileText, Inbox, ReceiptText, Ship } from 'lucide-react';
import { SERVICE_LABELS, STATUS_LABELS } from '@/lib/blog/reference';

export default function AdminOverview() {
  const [counts, setCounts] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [total, newCount, quoted, live, requestPage] = await Promise.all([
        base44.entities.Request.count(),
        base44.entities.Request.count({ status: 'new' }),
        base44.entities.Quotation.count({ status: 'sent' }),
        base44.entities.Shipment.count({ status: { $ne: 'delivered' } }),
        base44.entities.Request.filter({}, { sort: '-created_date', limit: 6 }),
      ]);
      setCounts({ total, newCount, quoted, live });
      setRecent(requestPage.items ?? requestPage ?? []);
    };
    load();
  }, []);

  return (
    <div className="space-y-5">
      <StatGrid
        items={[
          { label: 'All requests', value: counts?.total ?? '—', icon: FileText, hint: 'All three verticals' },
          { label: 'Awaiting review', value: counts?.newCount ?? '—', icon: Inbox, hint: 'New submissions' },
          { label: 'Quotations out', value: counts?.quoted ?? '—', icon: ReceiptText, hint: 'Sent, not yet answered' },
          { label: 'Live shipments', value: counts?.live ?? '—', icon: Ship, hint: 'Booked, not delivered' },
        ]}
      />

      <div className="rounded-2xl border border-brand-navy/10 bg-white">
        <div className="flex items-center justify-between border-b border-brand-navy/8 px-5 py-4">
          <p className="font-heading text-[13.5px] font-semibold text-brand-navy">Latest requests</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-navy/35">Queue</p>
        </div>
        <div className="divide-y divide-brand-navy/6">
          {recent.length === 0 ? (
            <p className="px-5 py-8 text-center font-body text-[12.5px] text-brand-ink/50">
              No requests yet. Public submissions appear here immediately.
            </p>
          ) : null}
          {recent.map((request) => (
            <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-brand-navy">{request.reference}</span>
                  <StatusBadge status={request.status} label={STATUS_LABELS[request.status]} />
                  <span className="font-body text-[10.5px] uppercase tracking-[0.14em] text-brand-navy/30">
                    {SERVICE_LABELS[request.type]}
                  </span>
                </div>
                <p className="mt-1 font-body text-[12px] text-brand-ink/55">
                  {request.customer_name} · {request.customer_email}
                </p>
              </div>
              <p className="font-mono text-[10.5px] text-brand-navy/30">
                {new Date(request.created_date).toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}