import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Loader2, MapPin, Package, Ship } from 'lucide-react';
import { base44 } from '@/api/base44client';
import Seo from '@/components/site/seo';
import PageHero from '@/components/site/pagehero';
import TrackingTimeline from '@/components/tracking/trackingtimeline';
import { SERVICE_LABELS, STATUS_LABELS, SHIPMENT_STATUS_LABELS } from '@/lib/blog/reference';

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function TrackShipment() {
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('ref') || '';
  const [reference, setReference] = useState(initial);
  const [state, setState] = useState('idle');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const track = async (value) => {
    const clean = value.trim();
    if (!clean) {
      setError('Enter the reference from your quotation or shipment confirmation.');
      return;
    }
    setError('');
    setState('loading');
    try {
      const response = await base44.functions.invoke('trackShipment', { reference: clean });
      if (response.data?.found) {
        setResult(response.data);
        setState('found');
      } else {
        setResult(null);
        setState('missing');
      }
    } catch (invokeError) {
      setError(invokeError?.response?.data?.error || invokeError.message || 'Tracking is unavailable right now.');
      setState('error');
    }
  };

  useEffect(() => {
    if (initial) track(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Seo
        title="Track Your Shipment — India to Bhutan and Worldwide | Bodh Logistics"
        description="Enter your shipment reference to see recorded milestones from booking and warehouse receipt through dispatch, transit and delivery."
        path="/track-shipment"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Track Shipment', path: '/track-shipment' },
        ]}
      />

      <PageHero
        breadcrumb="Track Shipment"
        eyebrow="Shipment visibility"
        title="Your Shipment. Your Visibility."
        description="Enter the reference you received from our team. Milestones appear as they are recorded by operations — no simulated locations, no invented carrier feeds."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-bodh max-w-4xl">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              track(reference);
            }}
            className="rounded-2xl border border-brand-navy/10 bg-white p-3 shadow-[0_24px_60px_-40px_rgba(16,43,78,0.45)]"
          >
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                placeholder="e.g. BODH-FRT-8K2M9X"
                aria-label="Tracking reference"
                className="h-12 flex-1 rounded-xl bg-brand-grey px-4 font-body text-sm text-brand-navy outline-none placeholder:text-brand-navy/35"
              />
              <button
                type="submit"
                disabled={state === 'loading'}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-orange px-7 font-body text-sm font-bold text-brand-navy transition-all hover:-translate-y-0.5 disabled:opacity-60"
              >
                {state === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Track Shipment
              </button>
            </div>
          </form>

          {error ? (
            <p className="mt-3 flex items-center gap-2 px-1 text-[12.5px] font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {error}
            </p>
          ) : null}

          {state === 'missing' ? (
            <div className="mt-8 rounded-2xl border border-brand-navy/10 bg-brand-grey p-7 text-center">
              <p className="font-heading text-base font-semibold text-brand-navy">No record for that reference</p>
              <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-brand-ink/60">
                Check the reference on your quotation or shipment confirmation. It usually starts with
                BODH-. If it still does not resolve, contact our team and we will check manually.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 font-body text-[12.5px] font-bold text-white"
              >
                Contact support
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : null}

          {state === 'found' && result?.kind === 'shipment' ? (
            <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-2xl border border-brand-navy/10 bg-white p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-brand-navy/10 pb-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-navy/40">
                      Shipment
                    </p>
                    <p className="mt-1.5 font-heading text-lg font-bold text-brand-navy">
                      {result.shipment.reference}
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-navy px-3 py-1.5 font-body text-[11px] font-semibold text-white">
                    {SHIPMENT_STATUS_LABELS[result.shipment.status] || result.shipment.status}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-brand-navy/35">Route</p>
                    <p className="mt-1 text-[13px] text-brand-ink/70">
                      {result.shipment.origin || 'India'} → {result.shipment.destination_city
                        ? `${result.shipment.destination_city}, `
                        : ''}
                      {result.shipment.destination_country}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-brand-navy/35">Mode</p>
                    <p className="mt-1 text-[13px] capitalize text-brand-ink/70">{result.shipment.mode}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-brand-navy/35">ETD</p>
                    <p className="mt-1 text-[13px] text-brand-ink/70">{formatDate(result.shipment.etd)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-brand-navy/35">ETA</p>
                    <p className="mt-1 text-[13px] text-brand-ink/70">{formatDate(result.shipment.eta)}</p>
                  </div>
                </div>

                {result.shipment.notes ? (
                  <p className="mt-5 rounded-lg bg-brand-grey p-3 text-[12.5px] leading-relaxed text-brand-ink/60">
                    {result.shipment.notes}
                  </p>
                ) : null}
              </div>

              <div className="rounded-2xl border border-brand-navy/10 bg-white p-6">
                <p className="mb-5 font-heading text-sm font-semibold text-brand-navy">Milestones</p>
                <TrackingTimeline events={result.events} currentStatus={result.shipment.status} />
              </div>
            </div>
          ) : null}

          {state === 'found' && result?.kind === 'request' ? (
            <div className="mt-8 rounded-2xl border border-brand-navy/10 bg-white p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-navy/40">
                    Request
                  </p>
                  <p className="mt-1.5 font-heading text-lg font-bold text-brand-navy">{result.request.reference}</p>
                  <p className="mt-1 text-[13px] text-brand-ink/60">
                    {SERVICE_LABELS[result.request.type] || result.request.type}
                  </p>
                </div>
                <span className="rounded-full bg-brand-orange/12 px-3 py-1.5 font-body text-[11px] font-semibold text-brand-orange">
                  {STATUS_LABELS[result.request.status] || result.request.status}
                </span>
              </div>
              <p className="mt-5 text-[13px] leading-relaxed text-brand-ink/60">
                This reference belongs to an open request, not yet a booked shipment. Once a booking is
                confirmed you will receive a shipment reference with full milestone tracking.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 font-body text-[12.5px] font-bold text-white"
                >
                  View in dashboard
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-2.5 font-body text-[12.5px] font-semibold text-brand-navy"
                >
                  Ask about this request
                </Link>
              </div>
            </div>
          ) : null}

          {state === 'idle' ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Package, title: 'Request received', copy: 'Your requirement is logged with a reference.' },
                { icon: Ship, title: 'Booking confirmed', copy: 'A shipment reference is issued on approval.' },
                { icon: MapPin, title: 'Milestones recorded', copy: 'Each movement is dated and attributed.' },
              ].map(({ icon: Icon, title, copy }) => (
                <div key={title} className="rounded-xl border border-brand-navy/10 bg-brand-grey/60 p-5">
                  <Icon className="h-4 w-4 text-brand-royal" />
                  <p className="mt-4 font-heading text-[13px] font-semibold text-brand-navy">{title}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-brand-ink/55">{copy}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}