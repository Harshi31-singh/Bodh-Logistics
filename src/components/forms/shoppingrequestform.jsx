import { useState } from 'react';
import { CheckCircle2, Loader2, Plus, Trash2, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import FormField from './FormField';
import { buildReference } from '@/lib/blog/reference';
import { useToast } from '@/components/ui/use-toast';

const inputClass =
  'h-11 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/30 focus:border-brand-royal';
const areaClass =
  'w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2.5 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/30 focus:border-brand-royal';

const emptyItem = () => ({ product_url: '', product_name: '', quantity: '', size: '', colour: '', notes: '' });

export default function ShoppingRequestForm() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    destination_country: '',
    notes: '',
  });
  const [items, setItems] = useState([emptyItem()]);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const setItem = (index, key, value) =>
    setItems((current) => current.map((item, i) => (i === index ? { ...item, [key]: value } : item)));

  const validate = () => {
    const next = {};
    if (!form.customer_name.trim()) next.customer_name = 'Enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email)) next.customer_email = 'Enter a valid email';
    if (!form.destination_country.trim()) next.destination_country = 'Enter the destination country';
    const usable = items.filter((item) => item.product_url.trim() || item.product_name.trim());
    if (usable.length === 0) next.items = 'Add at least one product link or product name';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const attachment_uris = [];
      for (const file of files) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        attachment_uris.push(file_uri);
      }
      const ref = buildReference('SHP');
      await base44.entities.Request.create({
        ...form,
        reference: ref,
        type: 'shopping',
        status: 'new',
        items: items.filter((item) => item.product_url.trim() || item.product_name.trim()),
        attachment_uris,
      });
      setReference(ref);
      toast({ title: 'Shopping request received', description: `Reference ${ref}` });
    } catch (error) {
      toast({ title: 'Could not submit request', description: error.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-2xl border border-brand-orange/30 bg-brand-light/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-brand-deep" />
        <h3 className="mt-4 font-heading text-xl font-semibold text-brand-navy">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-brand-ink/65">
          Your shopping reference is <span className="font-mono font-semibold text-brand-navy">{reference}</span>.
          Our team will review each product link and send you a purchase quotation.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/dashboard"
            className="rounded-full bg-brand-navy px-5 py-3 font-body text-[13px] font-bold text-white"
          >
            Go to dashboard
          </Link>
          <Link
            to="/track-shipment"
            className="rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy"
          >
            Track a shipment
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" error={errors.customer_name}>
          <input name="customer_name" className={inputClass} value={form.customer_name} onChange={(e) => set('customer_name', e.target.value)} />
        </FormField>
        <FormField label="Email" error={errors.customer_email}>
          <input name="customer_email" type="email" className={inputClass} value={form.customer_email} onChange={(e) => set('customer_email', e.target.value)} />
        </FormField>
        <FormField label="Phone / WhatsApp" hint="optional">
          <input className={inputClass} value={form.customer_phone} onChange={(e) => set('customer_phone', e.target.value)} />
        </FormField>
        <FormField label="Destination country" error={errors.destination_country}>
          <input name="destination_country" className={inputClass} value={form.destination_country} onChange={(e) => set('destination_country', e.target.value)} />
        </FormField>
      </div>

      <div className="rounded-xl border border-brand-navy/10 bg-brand-grey/60 p-4">
        <div className="flex items-center justify-between">
          <p className="font-heading text-sm font-semibold text-brand-navy">Products</p>
          <button
            type="button"
            onClick={() => setItems((current) => [...current, emptyItem()])}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-body text-[12px] font-bold text-brand-navy ring-1 ring-brand-navy/10"
          >
            <Plus className="h-3.5 w-3.5" />
            Add product
          </button>
        </div>
        {errors.items ? <p className="mt-2 text-[11.5px] font-medium text-red-600">{errors.items}</p> : null}

        <div className="mt-4 space-y-4">
          {items.map((item, index) => (
            <div key={index} className="rounded-lg border border-brand-navy/10 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-navy/40">
                  Item {String(index + 1).padStart(2, '0')}
                </span>
                {items.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => setItems((current) => current.filter((_, i) => i !== index))}
                    className="text-brand-navy/35 transition-colors hover:text-red-600"
                    aria-label="Remove product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Product URL" className="sm:col-span-2">
                  <input
                    name="product_url"
                    className={inputClass}
                    placeholder="https://..."
                    value={item.product_url}
                    onChange={(e) => setItem(index, 'product_url', e.target.value)}
                  />
                </FormField>
                <FormField label="Product name" className="sm:col-span-2">
                  <input className={inputClass} value={item.product_name} onChange={(e) => setItem(index, 'product_name', e.target.value)} />
                </FormField>
                <FormField label="Quantity">
                  <input className={inputClass} value={item.quantity} onChange={(e) => setItem(index, 'quantity', e.target.value)} />
                </FormField>
                <FormField label="Size">
                  <input className={inputClass} value={item.size} onChange={(e) => setItem(index, 'size', e.target.value)} />
                </FormField>
                <FormField label="Colour">
                  <input className={inputClass} value={item.colour} onChange={(e) => setItem(index, 'colour', e.target.value)} />
                </FormField>
                <FormField label="Preferences / notes">
                  <input className={inputClass} value={item.notes} onChange={(e) => setItem(index, 'notes', e.target.value)} />
                </FormField>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FormField label="Additional notes" hint="optional">
        <textarea rows={3} className={areaClass} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </FormField>

      <FormField label="Reference files" hint="optional · stored privately">
        <div className="flex items-center gap-3 rounded-lg border border-dashed border-brand-navy/20 px-3 py-3">
          <Upload className="h-4 w-4 text-brand-navy/40" />
          <input
            type="file"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files || []))}
            className="w-full font-body text-xs text-brand-ink/60 file:mr-3 file:rounded-full file:border-0 file:bg-brand-navy file:px-3 file:py-1.5 file:font-body file:text-[11px] file:font-semibold file:text-white"
          />
        </div>
      </FormField>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-orange font-body text-sm font-bold text-brand-navy transition-all hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {submitting ? 'Submitting…' : 'Submit shopping request'}
      </button>
    </form>
  );
}