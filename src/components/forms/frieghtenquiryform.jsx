import { useState } from 'react';
import { CheckCircle2, Loader2, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import FormField from './FormField';
import { buildReference } from '@/lib/blog/reference';
import { useToast } from '@/components/ui/use-toast';

const inputClass =
  'h-11 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/30 focus:border-brand-royal';
const areaClass =
  'w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2.5 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/30 focus:border-brand-royal';

const MODES = ['Surface', 'Sea freight', 'Air freight', 'Courier', 'Not sure yet'];
const CARGO_TYPES = ['General cargo', 'Fragile', 'Textiles', 'Electronics', 'Machinery', 'Personal effects', 'Other'];

export default function FreightEnquiryForm() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    company: '',
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    pickup_location: '',
    destination_country: '',
    destination_city: '',
    cargo_type: '',
    preferred_mode: '',
    package_count: '',
    weight_kg: '',
    dimensions: '',
    pickup_date: '',
    notes: '',
    product_name: '',
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const validate = () => {
    const next = {};
    if (!form.customer_name.trim()) next.customer_name = 'Enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email)) next.customer_email = 'Enter a valid email';
    if (!form.pickup_location.trim()) next.pickup_location = 'Enter the pickup location';
    if (!form.destination_country.trim()) next.destination_country = 'Enter the destination country';
    if (!form.product_name.trim()) next.product_name = 'Describe the cargo';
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
      const ref = buildReference('FRT');
      await base44.entities.Request.create({
        ...form,
        reference: ref,
        type: 'logistics',
        status: 'new',
        attachment_uris,
      });
      setReference(ref);
      toast({ title: 'Freight enquiry received', description: `Reference ${ref}` });
    } catch (error) {
      toast({ title: 'Could not submit enquiry', description: error.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-2xl border border-brand-orange/30 bg-brand-light/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-brand-deep" />
        <h3 className="mt-4 font-heading text-xl font-semibold text-brand-navy">Enquiry received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-brand-ink/65">
          Your freight reference is <span className="font-mono font-semibold text-brand-navy">{reference}</span>.
          We will review route feasibility and cargo details before sending a transport quotation.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard" className="rounded-full bg-brand-navy px-5 py-3 font-body text-[13px] font-bold text-white">
            Go to dashboard
          </Link>
          <Link to="/track-shipment" className="rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy">
            Track a shipment
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Customer / company">
          <input className={inputClass} value={form.company} onChange={(e) => set('company', e.target.value)} />
        </FormField>
        <FormField label="Contact name" error={errors.customer_name}>
          <input className={inputClass} value={form.customer_name} onChange={(e) => set('customer_name', e.target.value)} />
        </FormField>
        <FormField label="Email" error={errors.customer_email}>
          <input type="email" className={inputClass} value={form.customer_email} onChange={(e) => set('customer_email', e.target.value)} />
        </FormField>
        <FormField label="Phone / WhatsApp">
          <input className={inputClass} value={form.customer_phone} onChange={(e) => set('customer_phone', e.target.value)} />
        </FormField>
        <FormField label="Pickup location" error={errors.pickup_location}>
          <input className={inputClass} placeholder="City / state in India" value={form.pickup_location} onChange={(e) => set('pickup_location', e.target.value)} />
        </FormField>
        <FormField label="Destination country" error={errors.destination_country}>
          <input className={inputClass} value={form.destination_country} onChange={(e) => set('destination_country', e.target.value)} />
        </FormField>
        <FormField label="Destination city">
          <input className={inputClass} value={form.destination_city} onChange={(e) => set('destination_city', e.target.value)} />
        </FormField>
        <FormField label="Preferred shipping mode">
          <select className={inputClass} value={form.preferred_mode} onChange={(e) => set('preferred_mode', e.target.value)}>
            <option value="">Select a mode</option>
            {MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Cargo description" error={errors.product_name} className="sm:col-span-2">
          <input className={inputClass} placeholder="What is being moved?" value={form.product_name} onChange={(e) => set('product_name', e.target.value)} />
        </FormField>
        <FormField label="Package count">
          <input className={inputClass} value={form.package_count} onChange={(e) => set('package_count', e.target.value)} />
        </FormField>
        <FormField label="Total weight (kg)">
          <input className={inputClass} value={form.weight_kg} onChange={(e) => set('weight_kg', e.target.value)} />
        </FormField>
        <FormField label="Dimensions" hint="L × W × H per package">
          <input className={inputClass} value={form.dimensions} onChange={(e) => set('dimensions', e.target.value)} />
        </FormField>
        <FormField label="Cargo type">
          <select className={inputClass} value={form.cargo_type} onChange={(e) => set('cargo_type', e.target.value)}>
            <option value="">Select a type</option>
            {CARGO_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Preferred pickup date">
          <input type="date" className={inputClass} value={form.pickup_date} onChange={(e) => set('pickup_date', e.target.value)} />
        </FormField>
      </div>

      <FormField label="Special instructions" hint="optional">
        <textarea rows={3} className={areaClass} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </FormField>

      <FormField label="Documents" hint="optional · stored privately">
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
        {submitting ? 'Submitting…' : 'Submit freight enquiry'}
      </button>
    </form>
  );
}