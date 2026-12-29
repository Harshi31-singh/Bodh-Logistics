import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { SERVICE_LABELS, STATUS_LABELS } from '@/lib/blog/reference';

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RequestList({ requests, emptyHint, showTitle = true }) {
  if (!requests.length) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-navy/15 bg-white/60 p-8 text-center">
        <p className="font-heading text-sm font-semibold text-brand-navy">No requests yet</p>
        <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-brand-ink/55">
          {emptyHint || 'Submit a shopping, sourcing or freight request and it will appear here.'}
        </p>
        <Link
          to="/get-quote"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-4 py-2 font-body text-[12px] font-bold text-white"
        >
          Start a request
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white">
      {showTitle ? (
        <div className="flex items-center justify-between border-b border-brand-navy/8 px-5 py-4">
          <p className="font-heading text-[13.5px] font-semibold text-brand-navy">Requests</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-navy/35">
            {requests.length} total
          </p>
        </div>
      ) : null}
      <div className="divide-y divide-brand-navy/6">
        {requests.map((request) => (
          <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-medium text-brand-navy">{request.reference}</span>
                <StatusBadge status={request.status} label={STATUS_LABELS[request.status]} />
              </div>
              <p className="mt-1 truncate font-body text-[12.5px] text-brand-ink/60">
                {SERVICE_LABELS[request.type] || request.type}
                {request.product_name ? ` · ${request.product_name}` : ''}
                {request.destination_country ? ` · ${request.destination_country}` : ''}
              </p>
            </div>
            <p className="font-mono text-[10.5px] text-brand-navy/35">{formatDate(request.created_date)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}