import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2, Paperclip, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import FormField from '@/components/forms/FormField';
import { buildReference } from '@/lib/blog/reference';
import { useToast } from '@/components/ui/use-toast';
import { COUNTRIES } from '@/lib/blog/countries';

export const SERVICE_CATEGORIES = [
  'Shop from India',
  'Factory Sourcing',
  'Product Procurement',
  'Wholesale Purchasing',
  'International Shipping',
  'Air Freight',
  'Sea Freight',
  'Road Transportation',
  'Cargo Services',
  'Bhutan to India Shipping',
  'India to Bhutan Shipping',
  'Customized Requirement',
  'Other',
];

export const PREFERRED_MODES = ['Air', 'Sea', 'Road', 'Cargo', 'Not Sure – Need Guidance'];

const COUNTRY_OPTIONS = Array.from(
  new Set(['India', ...COUNTRIES.map((item) => item.country)])
).sort((a, b) => a.localeCompare(b));

const inputClass =
  'h-11 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/35 focus:border-brand-royal';
const areaClass =
  'w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2.5 font-body text-sm text-brand-navy outline-none transition-colors placeholder:text-brand-navy/35 focus:border-brand-royal';
const MAX_FILES = 3;
const MAX_FILE_MB = 10;

const EMPTY = {
  customer_name: '',
  company: '',
  customer_email: '',
  customer_phone: '',
  customer_country: '',
  origin_country: 'India',
  destination_country: '',
  service_category: '',
  description: '',
  quantity: '',
  preferred_mode: '',
  notes: '',
};

export default function RequirementForm({
  defaultDestination = '',
  defaultService = '',
  defaultOrigin = 'India',
}) {
  const { toast } = useToast();
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    ...EMPTY,
    origin_country: defaultOrigin,
    destination_country: defaultDestination,
    service_category: defaultService,
  });

  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const destination = params.get('destination') || defaultDestination;
    const service = params.get('service') || defaultService;

    if (destination || service) {
      setForm((current) => ({
        ...current,
        destination_country: destination || current.destination_country,
        service_category: service || current.service_category,
      }));
    }
  }, [defaultDestination, defaultService]);

  const set = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const addFiles = (event) => {
    const picked = Array.from(event.target.files || []);
    const accepted = [];

    for (const file of picked) {
      if (files.length + accepted.length >= MAX_FILES) break;

      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: `${file.name} is over ${MAX_FILE_MB} MB.`,
          variant: 'destructive',
        });
        continue;
      }

      accepted.push(file);
    }

    setFiles((current) => [...current, ...accepted].slice(0, MAX_FILES));

    if (fileRef.current) {
      fileRef.current.value = '';
    }
  };

  const submit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    const next = {};

    if (!form.customer_name.trim()) {
      next.customer_name = 'Enter your full name';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.customer_email.trim())) {
      next.customer_email = 'Enter a valid email address';
    }

    const digits = form.customer_phone.replace(/[^0-9]/g, '');

    if (
      !form.customer_phone.trim().startsWith('+') ||
      digits.length < 8 ||
      digits.length > 15
    ) {
      next.customer_phone = 'Include your country code, e.g. +91 97317 33771';
    }

    if (!form.customer_country) {
      next.customer_country = 'Select your country';
    }

    if (!form.origin_country) {
      next.origin_country = 'Select the origin country';
    }

    if (!form.destination_country) {
      next.destination_country = 'Select the destination country';
    }

    if (!form.service_category) {
      next.service_category = 'Choose a service category';
    }

    if (form.description.trim().length < 10) {
      next.description = 'Describe what you need in a line or two';
    }

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    setSubmitting(true);

    try {
      const attachment_uris = [];

      for (const file of files) {
        const { file_uri } =
          await base44.integrations.Core.UploadPrivateFile({ file });

        attachment_uris.push(file_uri);
      }

      const ref = buildReference('REQ');

      await base44.entities.Request.create({
        reference: ref,
        type: 'custom',
        status: 'new',
        customer_name: form.customer_name.trim(),
        company: form.company.trim(),
        customer_email: form.customer_email.trim(),
        customer_phone: form.customer_phone.trim(),
        customer_country: form.customer_country,
        origin_country: form.origin_country,
        destination_country: form.destination_country,
        service_category: form.service_category,
        description: form.description.trim(),
        quantity: form.quantity.trim(),
        preferred_mode: form.preferred_mode,
        notes: form.notes.trim(),
        attachment_uris,
      });

      setReference(ref);

      toast({
        title: 'Request received',
        description: `Reference ${ref}`,
      });
    } catch (error) {
      toast({
        title: 'Could not submit your request',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (reference) {
    return (
      <div className="rounded-2xl border border-brand-orange/30 bg-brand-light/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brand-deep" />

        <h3 className="mt-4 font-heading text-xl font-semibold text-brand-navy">
          Request received
        </h3>

        <p className="mt-2 font-body text-[13.5px] leading-relaxed text-brand-ink/75">
          Your enquiry reference is{' '}
          <span className="font-mono font-semibold text-brand-navy">
            {reference}
          </span>
          . Our team reviews it and replies to{' '}
          {form.customer_email || 'your email'} during business hours.
        </p>

        <button
          type="button"
          onClick={() => {
            setReference('');
            setForm({ ...EMPTY, origin_country: defaultOrigin });
            setFiles([]);
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-white px-5 py-2.5 font-body text-[12.5px] font-semibold text-brand-navy hover:border-brand-orange/50"
        >
          Raise another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" error={errors.customer_name}>
          <input
            className={inputClass}
            value={form.customer_name}
            onChange={(e) => set('customer_name', e.target.value)}
            placeholder="Your name"
          />
        </FormField>

        <FormField label="Company name" hint="optional">
          <input
            className={inputClass}
            value={form.company}
            onChange={(e) => set('company', e.target.value)}
            placeholder="Business or trading name"
          />
        </FormField>

        <FormField label="Email address" error={errors.customer_email}>
          <input
            type="email"
            className={inputClass}
            value={form.customer_email}
            onChange={(e) => set('customer_email', e.target.value)}
            placeholder="you@company.com"
          />
        </FormField>

        <FormField
          label="Contact number"
          hint="with country code"
          error={errors.customer_phone}
        >
          <input
            type="tel"
            className={inputClass}
            value={form.customer_phone}
            onChange={(e) => set('customer_phone', e.target.value)}
            placeholder="+91 97317 33771"
          />
        </FormField>

        <FormField label="Your country" error={errors.customer_country}>
          <select
            className={inputClass}
            value={form.customer_country}
            onChange={(e) => set('customer_country', e.target.value)}
          >
            <option value="">Select country</option>
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Service category" error={errors.service_category}>
          <select
            className={inputClass}
            value={form.service_category}
            onChange={(e) => set('service_category', e.target.value)}
          >
            <option value="">Select a service</option>
            {SERVICE_CATEGORIES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Origin country" error={errors.origin_country}>
          <select
            className={inputClass}
            value={form.origin_country}
            onChange={(e) => set('origin_country', e.target.value)}
          >
            <option value="">Select origin</option>
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Destination country"
          error={errors.destination_country}
        >
          <select
            className={inputClass}
            value={form.destination_country}
            onChange={(e) => set('destination_country', e.target.value)}
          >
            <option value="">Select destination</option>
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        label="Product / shipment description"
        error={errors.description}
        hint="links, specification or cargo details"
      >
        <textarea
          rows={4}
          className={areaClass}
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          placeholder="What do you need sourced, bought or shipped?"
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Approximate quantity or weight" hint="optional">
          <input
            className={inputClass}
            value={form.quantity}
            onChange={(e) => set('quantity', e.target.value)}
            placeholder="e.g. 12 cartons · 240 kg"
          />
        </FormField>

        <FormField label="Preferred transportation mode">
          <select
            className={inputClass}
            value={form.preferred_mode}
            onChange={(e) => set('preferred_mode', e.target.value)}
          >
            <option value="">Select a mode</option>
            {PREFERRED_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Additional requirements" hint="optional">
        <textarea
          rows={3}
          className={areaClass}
          value={form.notes}
          onChange={(e) => set('notes', e.target.value)}
          placeholder="Timelines, packaging, documentation, special handling"
        />
      </FormField>

      <FormField label="Attachments" hint="optional · up to 3 files, 10 MB each">
        <div className="rounded-lg border border-dashed border-brand-navy/20 bg-brand-grey/60 p-4">
          <input
            ref={fileRef}
            type="file"
            multiple
            onChange={addFiles}
            accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
            className="block w-full font-body text-[12px] text-brand-ink/70 file:mr-3 file:rounded-full file:border-0 file:bg-brand-orange file:px-4 file:py-2 file:font-body file:text-[11.5px] file:font-semibold file:text-white"
          />

          <p className="mt-2 font-body text-[11px] text-brand-ink/55">
            Product images, shipment documents or requirement files (stored privately).
          </p>

          {files.length > 0 ? (
            <ul className="mt-3 space-y-1.5">
              {files.map((file, index) => (
                <li
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-2 rounded-md bg-white px-2.5 py-1.5 font-body text-[11.5px] text-brand-navy"
                >
                  <Paperclip className="h-3 w-3 shrink-0 text-brand-orange" />

                  <span className="min-w-0 flex-1 truncate">
                    {file.name}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setFiles((current) =>
                        current.filter((_, i) => i !== index)
                      )
                    }
                    aria-label={`Remove ${file.name}`}
                    className="text-brand-ink/50 hover:text-brand-deep"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </FormField>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-orange font-body text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-deep disabled:translate-y-0 disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {submitting ? 'Submitting…' : 'Submit request'}
      </button>

      <p className="text-center font-body text-[11px] text-brand-ink/55">
        Your enquiry is stored privately and reviewed by our team. Nothing is purchased or booked
        until you approve a quotation.
      </p>
    </form>
  );
}