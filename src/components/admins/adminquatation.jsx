import { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44client';
import StatusBadge from '@/components/dashboard/statusbadge';
import { useToast } from '@/components/ui/use-toast';

const STATUSES = ['draft', 'sent', 'approved', 'rejected'];

export default function AdminQuotations() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);

  const load = useCallback(async () => {
    const page = await base44.entities.Quotation.filter({}, { sort: '-created_date', limit: 100 });
    setRows(page.items ?? page ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const setStatus = async (quotation, status) => {
    try {
      await base44.entities.Quotation.update(quotation.id, { status });
      await load();
      toast({ title: 'Quotation status updated' });
    } catch (error) {
      toast({ title: 'Update failed', description: error.message, variant: 'destructive' });
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white">
      {rows.length === 0 ? (
        <p className="px-5 py-10 text-center font-body text-[12.5px] text-brand-ink/50">
          No quotations issued yet.
        </p>
      ) : null}
      {rows.map((quotation) => (
        <div
          key={quotation.id}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-navy/6 px-5 py-4 last:border-0"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11.5px] font-medium text-brand-navy">{quotation.reference}</span>
              <StatusBadge status={quotation.status} label={quotation.status.toUpperCase()} />
            </div>
            <p className="mt-1 font-body text-[12px] text-brand-ink/55">
              {quotation.customer_email} · {quotation.request_reference || 'request'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-display text-[15px] font-semibold text-brand-navy">
              {quotation.currency} {quotation.amount}
            </p>
            <select
              className="h-9 rounded-lg border border-brand-navy/12 bg-white px-2 font-body text-[12px] text-brand-navy outline-none"
              value={quotation.status}
              onChange={(e) => setStatus(quotation, e.target.value)}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}