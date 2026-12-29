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

const CATEGORIES = [
  'Apparel & textiles',
  'Home & lifestyle',
  'Electronics',
  'Packaging',
  'Industrial components',
  'Consumer goods',
  'Other',
];

export default function SourcingRequestForm() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    company: '',
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    destination_country: '',
    product_name: '',
    category: '',
    description: '',
    specifications: '',
    quantity: '',
    budget: '',
    quality_requirements: '',
    notes: '',
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const validate = () => {
    const next = {};
    if (!form.company.trim()) next.company = 'Enter your company name';
    if (!form.customer_name.trim()) next.customer_name = 'Enter the contact person';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email)) next.customer_email = 'Enter a valid email';
    if (!form.product_name.trim()) next.product_name = 'Enter the product you want sourced';
    if (!form.quantity.trim()) next.quantity = 'Enter the required quantity';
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
      const ref = buildReference('SRC');
      await base44.entities.Request.create({
        ...form,
        reference: ref,
        type: 'sourcing',
        status: 'new',
        attachment_uris,
      });
      setReference(ref);
      toast({ title: 'Sourcing requirement received', description: `Reference ${ref}` });
    } catch (error) {
      toast({ title: 'Could not submit requirement', description: error.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-2xl border border-brand-orange/30 bg-brand-light/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-brand-deep" />
        <h3 className="mt-4 font-heading text-xl font-semibold text-brand-navy">Requirement received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-brand-ink/65">
          Your sourcing reference is <span className="font-mono font-semibold text-brand-navy">{reference}</span>.
          We will review the specification and come back with manufacturer and supplier quotation options.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard" className="rounded-full bg-brand-navy px-5 py-3 font-body text-[13px] font-bold text-white">
            Go to dashboard
          </Link>
          <Link to="/contact" className="rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy">
            Talk to the team
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Company name" error={errors.company}>
          <input className={inputClass} value={form.company} onChange={(e) => set('company', e.target.value)} />
        </FormField>
        <FormField label="Contact person" error={errors.customer_name}>
          <input className={inputClass} value={form.customer_name} onChange={(e) => set('customer_name', e.target.value)} />
        </FormField>
        <FormField label="Email" error={errors.customer_email}>
          <input type="email" className={inputClass} value={form.customer_email} onChange={(e) => set('customer_email', e.target.value)} />
        </FormField>
        <FormField label="Phone / WhatsApp">
          <input className={inputClass} value={form.customer_phone} onChange={(e) => set('customer_phone', e.target.value)} />
        </FormField>
        <FormField label="Destination country">
          <input className={inputClass} value={form.destination_country} onChange={(e) => set('destination_country', e.target.value)} />
        </FormField>
        <FormField label="Product category">
          <select className={inputClass} value={form.category} onChange={(e) => set('category', e.target.value)}>
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Product name" error={errors.product_name}>
          <input className={inputClass} value={form.product_name} onChange={(e) => set('product_name', e.target.value)} />
        </FormField>
        <FormField label="Required quantity" error={errors.quantity}>
          <input className={inputClass} placeholder="e.g. 500 units" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} />
        </FormField>
        <FormField label="Target budget" hint="optional">
          <input className={inputClass} placeholder="Per unit or total, with currency" value={form.budget} onChange={(e) => set('budget', e.target.value)} />
        </FormField>
        <FormField label="Quality requirements" hint="optional">
          <input className={inputClass} placeholder="Certifications, grade, tolerance…" value={form.quality_requirements} onChange={(e) => set('quality_requirements', e.target.value)} />
        </FormField>
      </div>

      <FormField label="Product description">
        <textarea rows={3} className={areaClass} value={form.description} onChange={(e) => set('description', e.target.value)} />
      </FormField>
      <FormField label="Specifications">
        <textarea rows={3} className={areaClass} placeholder="Material, dimensions, finish, packaging…" value={form.specifications} onChange={(e) => set('specifications', e.target.value)} />
      </FormField>
      <FormField label="Additional instructions" hint="optional">
        <textarea rows={2} className={areaClass} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </FormField>

      <FormField label="Reference images" hint="optional · stored privately">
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
        {submitting ? 'Submitting…' : 'Submit sourcing requirement'}
      </button>
    </form>
  );
}