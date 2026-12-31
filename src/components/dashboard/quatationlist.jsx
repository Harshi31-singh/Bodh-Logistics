import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44client';
import { useToast } from '@/components/ui/use-toast';
import StatusBadge from './statusbadge';

function formatAmount(amount, currency) {
  if (amount === undefined || amount === null) return '—';
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency || 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency || ''} ${amount}`;
  }
}

export default function QuotationList({ quotations, onChanged }) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(null);

  const respond = async (quotation, decision) => {
    setBusy(quotation.id);
    try {
      await base44.functions.invoke('reviewQuotation', {
        quotation_id: quotation.id,
        decision,
      });
      toast({
        title: decision === 'approved' ? 'Quotation approved' : 'Quotation declined',
        description: quotation.reference,
      });
      if (onChanged) await onChanged();
    } catch (error) {
      toast({
        title: 'Could not record your response',
        description: error?.response?.data?.error || error.message,
        variant: 'destructive',
      });
    } finally {
      setBusy(null);
    }
  };

  if (!quotations.length) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-navy/15 bg-white/60 p-8 text-center">
        <p className="font-heading text-sm font-semibold text-brand-navy">No quotations yet</p>
        <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-brand-ink/55">
          Quotations issued against your requests appear here for approval.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {quotations.map((quotation) => (
        <div key={quotation.id} className="rounded-2xl border border-brand-navy/10 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-medium text-brand-navy">{quotation.reference}</span>
                <StatusBadge status={quotation.status} label={quotation.status.toUpperCase()} />
              </div>
              <p className="mt-1.5 font-body text-[12.5px] text-brand-ink/55">
                For {quotation.request_reference || 'request'}
                {quotation.valid_until ? ` · valid until ${quotation.valid_until}` : ''}
              </p>
            </div>
            <p className="font-display text-xl font-semibold text-brand-navy">
              {formatAmount(quotation.amount, quotation.currency)}
            </p>
          </div>

          {quotation.scope ? (
            <p className="mt-3 rounded-lg bg-brand-grey p-3 text-[12.5px] leading-relaxed text-brand-ink/65">
              {quotation.scope}
            </p>
          ) : null}

          {quotation.status === 'sent' ? (
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy === quotation.id}
                onClick={() => respond(quotation, 'approved')}
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-4 py-2 font-body text-[12px] font-bold text-white transition-colors hover:bg-brand-royal disabled:opacity-60"
              >
                {busy === quotation.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                Approve quotation
              </button>
              <button
                type="button"
                disabled={busy === quotation.id}
                onClick={() => respond(quotation, 'rejected')}
                className="rounded-full border border-brand-navy/15 px-4 py-2 font-body text-[12px] font-semibold text-brand-navy transition-colors hover:bg-brand-grey disabled:opacity-60"
              >
                Decline
              </button>
            </div>
          ) : (
            <p className="mt-4 font-body text-[11.5px] text-brand-ink/45">
              {quotation.customer_response || 'Response recorded.'}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}