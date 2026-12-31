import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44client';
import FormField from '@/components/forms/formfield';
import { buildReference } from '@/lib/blog/reference';
import { useToast } from '@/components/ui/use-toast';

const inputClass =
  'h-11 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/30 focus:border-brand-royal';
const areaClass =
  'w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2.5 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/30 focus:border-brand-royal';

export default function ContactForm() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    company: '',
    product_name: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.customer_name.trim()) next.customer_name = 'Enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email)) next.customer_email = 'Enter a valid email';
    if (!form.notes.trim()) next.notes = 'Tell us what you need help with';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const ref = buildReference('MSG');
      await base44.entities.Request.create({
        ...form,
        reference: ref,
        type: 'contact',
        status: 'new',
      });
      setReference(ref);
      toast({ title: 'Message received', description: `Reference ${ref}` });
    } catch (error) {
      toast({ title: 'Could not send message', description: error.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-2xl border border-brand-orange/30 bg-brand-light/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-brand-deep" />
        <h3 className="mt-4 font-heading text-lg font-semibold text-brand-navy">Message received</h3>
        <p className="mt-2 text-sm text-brand-ink/65">
          Reference <span className="font-mono font-semibold text-brand-navy">{reference}</span>. Our team
          replies during business hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" error={errors.customer_name}>
          <input className={inputClass} value={form.customer_name} onChange={(e) => set('customer_name', e.target.value)} />
        </FormField>
        <FormField label="Email" error={errors.customer_email}>
          <input type="email" className={inputClass} value={form.customer_email} onChange={(e) => set('customer_email', e.target.value)} />
        </FormField>
        <FormField label="Phone / WhatsApp" hint="optional">
          <input className={inputClass} value={form.customer_phone} onChange={(e) => set('customer_phone', e.target.value)} />
        </FormField>
        <FormField label="Company" hint="optional">
          <input className={inputClass} value={form.company} onChange={(e) => set('company', e.target.value)} />
        </FormField>
      </div>
      <FormField label="Subject">
        <input className={inputClass} placeholder="Shopping, sourcing, freight or something else" value={form.product_name} onChange={(e) => set('product_name', e.target.value)} />
      </FormField>
      <FormField label="Message" error={errors.notes}>
        <textarea rows={4} className={areaClass} value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </FormField>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-navy font-body text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-royal disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}