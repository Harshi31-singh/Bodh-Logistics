import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';

export default function TrackingBox({ variant = 'light', className = '' }) {
  const [reference, setReference] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const isDark = variant === 'dark';

  const submit = (event) => {
    event.preventDefault();
    const value = reference.trim();
    if (!value) {
      setError('Enter the tracking reference from your quotation or shipment confirmation.');
      return;
    }
    setError('');
    navigate(`/track-shipment?ref=${encodeURIComponent(value)}`);
  };

  return (
    <form onSubmit={submit} className={className} noValidate>
      <div
        className={`flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:items-center ${
          isDark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white shadow-[0_18px_50px_-28px_rgba(16,43,78,0.45)] ring-1 ring-brand-navy/10'
        }`}
      >
        <div className="flex flex-1 items-center gap-3 px-3">
          <Search className={`h-4 w-4 shrink-0 ${isDark ? 'text-white/50' : 'text-brand-navy/35'}`} />
          <input
            value={reference}
            onChange={(event) => {
              setReference(event.target.value);
              if (error) setError('');
            }}
            placeholder="Enter your tracking reference number"
            aria-label="Tracking reference number"
            className={`h-11 w-full bg-transparent text-sm outline-none placeholder:text-current/40 ${
              isDark ? 'text-white placeholder:text-white/40' : 'text-brand-navy placeholder:text-brand-navy/35'
            }`}
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 font-body text-sm font-bold text-brand-navy transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(242,140,56,0.9)]"
        >
          Track Shipment
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {error ? (
        <p className={`mt-2 px-2 text-xs ${isDark ? 'text-brand-orange' : 'text-red-600'}`}>{error}</p>
      ) : null}
    </form>
  );
}