
import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialogue';
import StatusBadge from '@/components/dashboard/statusbadge';
import { useToast } from '@/components/ui/use-toast';
import {
  buildReference,
  SERVICE_LABELS,
  STATUS_LABELS,
} from '@/lib/blog/reference';

const inputClass =
  'h-10 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-[13px] text-brand-navy outline-none focus:border-brand-royal';

const areaClass =
  'w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2 font-body text-[13px] text-brand-navy outline-none focus:border-brand-royal';

const STATUSES = [
  'new',
  'under_review',
  'contacted',
  'quoted',
  'approved',
  'in_progress',
  'completed',
  'cancelled',
];

const TYPES = ['shopping', 'sourcing', 'logistics', 'custom', 'contact'];
const QUOTABLE = ['shopping', 'sourcing', 'logistics'];

export default function AdminRequests() {
  const { toast } = useToast();

  const [rows, setRows] = useState([]);
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);

  const [quote, setQuote] = useState({
    amount: '',
    currency: 'INR',
    scope: '',
    valid_until: '',
  });

  const [shipment, setShipment] = useState({
    mode: 'surface',
    destination_city: '',
    eta: '',
    packages: '',
    weight_kg: '',
  });

  const load = useCallback(async () => {
    const query = {};

    if (type !== 'all') query.type = type;
    if (status !== 'all') query.status = status;

    const page = await base44.entities.Request.filter(query, {
      sort: '-created_date',
      limit: 100,
    });

    setRows(page.items ?? page ?? []);
  }, [type, status]);

  useEffect(() => {
    load().catch((error) => {
      toast({
        title: 'Could not load requests',
        description: error.message,
        variant: 'destructive',
      });
    });
  }, [load, toast]);

  const updateRequest = async (data) => {
    if (!selected) return;

    setBusy(true);

    try {
      const updated = await base44.entities.Request.update(selected.id, data);

      setSelected((current) => ({
        ...current,
        ...(updated || data),
      }));

      await load();

      toast({ title: 'Request updated' });
    } catch (error) {
      toast({
        title: 'Update failed',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setBusy(false);
    }
  };

  const createQuotation = async (event) => {
    event.preventDefault();

    if (!quote.amount || Number(quote.amount) <= 0) {
      toast({
        title: 'Enter a valid quotation amount',
        variant: 'destructive',
      });
      return;
    }

    setBusy(true);

    try {
      await base44.entities.Quotation.create({
        reference: buildReference('QTN'),
        request_reference: selected.reference,
        request_id: selected.id,
        service: QUOTABLE.includes(selected.type)
          ? selected.type
          : 'logistics',
        customer_name: selected.customer_name,
        customer_email: selected.customer_email,
        scope: quote.scope,
        amount: Number(quote.amount),
        currency: quote.currency,
        valid_until: quote.valid_until,
        status: 'sent',
      });

      await base44.entities.Request.update(selected.id, {
        status: 'quoted',
      });

      setQuote({
        amount: '',
        currency: 'INR',
        scope: '',
        valid_until: '',
      });

      await load();

      setSelected((current) => ({
        ...current,
        status: 'quoted',
      }));

      toast({ title: 'Quotation sent to customer' });
    } catch (error) {
      toast({
        title: 'Could not create quotation',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setBusy(false);
    }
  };

  const createShipment = async (event) => {
    event.preventDefault();

    setBusy(true);

    try {
      const reference = buildReference('TRK');

      await base44.entities.Shipment.create({
        reference,
        customer_name: selected.customer_name,
        customer_email: selected.customer_email,
        request_reference: selected.reference,
        origin: 'India',
        destination_country:
          selected.destination_country || 'To be confirmed',
        destination_city: shipment.destination_city,
        mode: shipment.mode,
        status: 'booked',
        packages: shipment.packages
          ? Number(shipment.packages)
          : undefined,
        weight_kg: shipment.weight_kg,
        eta: shipment.eta,
      });

      await base44.entities.TrackingEvent.create({
        shipment_reference: reference,
        status: 'booked',
        location: 'India',
        note: `Booking confirmed against request ${selected.reference}`,
        event_date: new Date().toISOString(),
      });

      await base44.entities.Request.update(selected.id, {
        status: 'in_progress',
      });

      await load();

      setSelected((current) => ({
        ...current,
        status: 'in_progress',
      }));

      setShipment({
        mode: 'surface',
        destination_city: '',
        eta: '',
        packages: '',
        weight_kg: '',
      });

      toast({
        title: 'Shipment created',
        description: reference,
      });
    } catch (error) {
      toast({
        title: 'Could not create shipment',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <select
          className={inputClass + ' max-w-[180px]'}
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="all">All services</option>

          {TYPES.map((item) => (
            <option key={item} value={item}>
              {SERVICE_LABELS[item]}
            </option>
          ))}
        </select>

        <select
          className={inputClass + ' max-w-[180px]'}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All statuses</option>

          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {STATUS_LABELS[item]}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white">
        <div className="hidden grid-cols-[1fr_1fr_120px_100px_90px] gap-3 border-b border-brand-navy/8 px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-brand-navy/35 lg:grid">
          <span>Reference</span>
          <span>Customer</span>
          <span>Service</span>
          <span>Status</span>
          <span>Date</span>
        </div>

        {rows.length === 0 && (
          <p className="px-5 py-10 text-center font-body text-[12.5px] text-brand-ink/50">
            No requests match this filter.
          </p>
        )}

        {rows.map((request) => (
          <button
            key={request.id}
            type="button"
            onClick={() => setSelected(request)}
            className="grid w-full grid-cols-2 items-center gap-3 border-b border-brand-navy/6 px-5 py-3.5 text-left transition-colors last:border-0 hover:bg-brand-grey/60 lg:grid-cols-[1fr_1fr_120px_100px_90px]"
          >
            <span className="font-mono text-[11.5px] font-medium text-brand-navy">
              {request.reference}
            </span>

            <span className="truncate font-body text-[12.5px] text-brand-ink/65">
              {request.customer_name}
              <span className="hidden text-brand-navy/35 sm:inline">
                {' '}· {request.customer_email}
              </span>
            </span>

            <span className="font-body text-[11.5px] text-brand-navy/50">
              {SERVICE_LABELS[request.type]}
            </span>

            <span>
              <StatusBadge
                status={request.status}
                label={STATUS_LABELS[request.status]}
              />
            </span>

            <span className="font-mono text-[10.5px] text-brand-navy/30">
              {request.created_date
                ? new Date(request.created_date).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                  })
                : '-'}
            </span>
          </button>
        ))}
      </div>

      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-lg text-brand-navy">
                  {selected.reference}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-brand-grey p-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-navy/35">
                      Customer
                    </p>

                    <p className="mt-1 text-[13px] font-medium text-brand-navy">
                      {selected.customer_name}
                    </p>

                    <p className="text-[12px] text-brand-ink/60">
                      {selected.customer_email}
                    </p>

                    {selected.customer_phone && (
                      <p className="text-[12px] text-brand-ink/60">
                        {selected.customer_phone}
                      </p>
                    )}
                  </div>

                  <div className="rounded-lg bg-brand-grey p-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand-navy/35">
                      Scope
                    </p>

                    <p className="mt-1 text-[12.5px] text-brand-ink/70">
                      {SERVICE_LABELS[selected.type]}
                      {selected.destination_country
                        ? ` · ${selected.destination_country}`
                        : ''}
                    </p>

                    {selected.preferred_mode && (
                      <p className="text-[12px] text-brand-ink/60">
                        Mode: {selected.preferred_mode}
                      </p>
                    )}

                    {selected.quantity && (
                      <p className="text-[12px] text-brand-ink/60">
                        Qty: {selected.quantity}
                      </p>
                    )}
                  </div>
                </div>

                {(selected.description ||
                  selected.notes ||
                  selected.specifications) && (
                  <div className="rounded-lg border border-brand-navy/10 p-3">
                    {selected.description && (
                      <p className="text-[12.5px] leading-relaxed text-brand-ink/70">
                        {selected.description}
                      </p>
                    )}

                    {selected.specifications && (
                      <p className="mt-2 text-[12px] leading-relaxed text-brand-ink/60">
                        Specs: {selected.specifications}
                      </p>
                    )}

                    {selected.notes && (
                      <p className="mt-2 text-[12px] leading-relaxed text-brand-ink/60">
                        Notes: {selected.notes}
                      </p>
                    )}
                  </div>
                )}

                {selected.items?.length > 0 && (
                  <div className="rounded-lg border border-brand-navy/10 p-3">
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-brand-navy/35">
                      Product rows ({selected.items.length})
                    </p>

                    <ul className="space-y-1.5">
                      {selected.items.map((item, index) => (
                        <li
                          key={index}
                          className="text-[12px] text-brand-ink/65"
                        >
                          {index + 1}. {item.product_name || 'Unnamed product'}
                          {item.quantity ? ` · Qty ${item.quantity}` : ''}
                          {item.size ? ` · ${item.size}` : ''}
                          {item.colour ? ` · ${item.colour}` : ''}

                          {item.product_url && (
                            <a
                              href={item.product_url}
                              target="_blank"
                              rel="noreferrer"
                              className="ml-1 text-brand-royal underline-offset-2 hover:underline"
                            >
                              link
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-body text-[11.5px] font-semibold text-brand-navy">
                      Status
                    </span>

                    <select
                      className={inputClass}
                      value={selected.status}
                      disabled={busy}
                      onChange={(e) =>
                        updateRequest({ status: e.target.value })
                      }
                    >
                      {STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {STATUS_LABELS[item]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1 block font-body text-[11.5px] font-semibold text-brand-navy">
                      Assigned to
                    </span>

                    <input
                      className={inputClass}
                      defaultValue={selected.assigned_to || ''}
                      disabled={busy}
                      onBlur={(e) =>
                        e.target.value !== (selected.assigned_to || '') &&
                        updateRequest({ assigned_to: e.target.value })
                      }
                      placeholder="Team member"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block font-body text-[11.5px] font-semibold text-brand-navy">
                    Internal notes
                  </span>

                  <textarea
                    className={areaClass}
                    rows={2}
                    defaultValue={selected.admin_notes || ''}
                    disabled={busy}
                    onBlur={(e) =>
                      e.target.value !== (selected.admin_notes || '') &&
                      updateRequest({ admin_notes: e.target.value })
                    }
                  />
                </label>

                {selected.type !== 'contact' && (
                  <>
                    <form
                      onSubmit={createQuotation}
                      className="rounded-lg border border-brand-navy/10 p-3"
                    >
                      <p className="mb-2 font-body text-[12px] font-semibold text-brand-navy">
                        Create quotation
                      </p>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <input
                          className={inputClass}
                          placeholder="Amount"
                          type="number"
                          min="0"
                          value={quote.amount}
                          onChange={(e) =>
                            setQuote({ ...quote, amount: e.target.value })
                          }
                        />

                        <select
                          className={inputClass}
                          value={quote.currency}
                          onChange={(e) =>
                            setQuote({ ...quote, currency: e.target.value })
                          }
                        >
                          <option>INR</option>
                          <option>USD</option>
                          <option>EUR</option>
                          <option>NPR</option>
                          <option>BTN</option>
                        </select>

                        <input
                          className={inputClass}
                          type="date"
                          value={quote.valid_until}
                          onChange={(e) =>
                            setQuote({ ...quote, valid_until: e.target.value })
                          }
                        />
                      </div>

                      <textarea
                        className={areaClass + ' mt-2'}
                        rows={2}
                        placeholder="What the quotation covers"
                        value={quote.scope}
                        onChange={(e) =>
                          setQuote({ ...quote, scope: e.target.value })
                        }
                      />

                      <button
                        type="submit"
                        disabled={busy}
                        className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-navy px-4 py-2 font-body text-[11.5px] font-bold text-white disabled:opacity-60"
                      >
                        {busy && (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        )}
                        Send quotation
                      </button>
                    </form>

                    <form
                      onSubmit={createShipment}
                      className="rounded-lg border border-brand-navy/10 p-3"
                    >
                      <p className="mb-2 font-body text-[12px] font-semibold text-brand-navy">
                        Create shipment
                      </p>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <select
                          className={inputClass}
                          value={shipment.mode}
                          onChange={(e) =>
                            setShipment({ ...shipment, mode: e.target.value })
                          }
                        >
                          <option value="surface">Surface</option>
                          <option value="sea">Sea</option>
                          <option value="air">Air</option>
                          <option value="courier">Courier</option>
                        </select>

                        <input
                          className={inputClass}
                          placeholder="Destination city"
                          value={shipment.destination_city}
                          onChange={(e) =>
                            setShipment({
                              ...shipment,
                              destination_city: e.target.value,
                            })
                          }
                        />

                        <input
                          className={inputClass}
                          placeholder="Packages"
                          value={shipment.packages}
                          onChange={(e) =>
                            setShipment({
                              ...shipment,
                              packages: e.target.value,
                            })
                          }
                        />

                        <input
                          className={inputClass}
                          placeholder="Weight (kg)"
                          value={shipment.weight_kg}
                          onChange={(e) =>
                            setShipment({
                              ...shipment,
                              weight_kg: e.target.value,
                            })
                          }
                        />

                        <input
                          className={inputClass}
                          type="date"
                          value={shipment.eta}
                          onChange={(e) =>
                            setShipment({ ...shipment, eta: e.target.value })
                          }
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={busy}
                        className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-orange px-4 py-2 font-body text-[11.5px] font-bold text-brand-navy disabled:opacity-60"
                      >
                        {busy && (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        )}
                        Create shipment
                      </button>
                    </form>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
