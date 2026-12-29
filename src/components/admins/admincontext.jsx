import { useEffect, useState } from 'react';
import { Check, Loader2, Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

const inputClass =
  'h-10 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-[12.5px] text-brand-navy outline-none focus:border-brand-royal';

export default function AdminContent() {
  const { toast } = useToast();
  const [settings, setSettings] = useState(null);
  const [settingsId, setSettingsId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  const [draft, setDraft] = useState({ name: '', company: '', quote: '' });

  useEffect(() => {
    const load = async () => {
      const existing = await base44.entities.SiteSettings.list();
      const record = (existing.items ?? existing ?? [])[0];
      if (record) {
        setSettingsId(record.id);
        setSettings({
          contact_email: record.contact_email || '',
          contact_phone: record.contact_phone || '',
          contact_address: record.contact_address || '',
          business_hours: record.business_hours || '',
          about_intro: record.about_intro || '',
          highlights_enabled: !!record.highlights_enabled,
          highlights: record.highlights || [],
        });
      } else {
        setSettings({
          contact_email: '',
          contact_phone: '',
          contact_address: '',
          business_hours: '',
          about_intro: '',
          highlights_enabled: false,
          highlights: [],
        });
      }
      const page = await base44.entities.Testimonial.filter({}, { sort: 'order', limit: 100 });
      setTestimonials(page.items ?? page ?? []);
    };
    load();
  }, []);

  const saveSettings = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (settingsId) {
        await base44.entities.SiteSettings.update(settingsId, settings);
      } else {
        const created = await base44.entities.SiteSettings.create(settings);
        setSettingsId(created.id);
      }
      toast({ title: 'Website settings saved' });
    } catch (error) {
      toast({ title: 'Could not save settings', description: error.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const addHighlight = () => {
    setSettings({
      ...settings,
      highlights: [...settings.highlights, { label: '', value: '' }],
    });
  };

  const updateHighlight = (index, key, value) => {
    setSettings({
      ...settings,
      highlights: settings.highlights.map((item, i) => (i === index ? { ...item, [key]: value } : item)),
    });
  };

  const addTestimonial = async (event) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.quote.trim()) {
      toast({ title: 'Name and quote are required', variant: 'destructive' });
      return;
    }
    await base44.entities.Testimonial.create({ ...draft, approved: false, order: testimonials.length });
    setDraft({ name: '', company: '', quote: '' });
    const page = await base44.entities.Testimonial.filter({}, { sort: 'order', limit: 100 });
    setTestimonials(page.items ?? page ?? []);
    toast({ title: 'Testimonial added — approve it to publish' });
  };

  const approve = async (item) => {
    await base44.entities.Testimonial.update(item.id, { approved: !item.approved });
    const page = await base44.entities.Testimonial.filter({}, { sort: 'order', limit: 100 });
    setTestimonials(page.items ?? page ?? []);
  };

  const removeTestimonial = async (item) => {
    await base44.entities.Testimonial.delete(item.id);
    setTestimonials(testimonials.filter((entry) => entry.id !== item.id));
  };

  if (!settings) {
    return <div className="h-40 animate-pulse rounded-2xl border border-brand-navy/10 bg-white" />;
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2 xl:items-start">
      <form onSubmit={saveSettings} className="rounded-2xl border border-brand-navy/10 bg-white p-5">
        <p className="font-heading text-[13.5px] font-semibold text-brand-navy">Contact & public content</p>
        <p className="mt-1 font-body text-[11.5px] text-brand-ink/50">
          Only verified information should be saved here — it is published on the website.
        </p>
        <div className="mt-4 space-y-2.5">
          <input className={inputClass} placeholder="Contact email" value={settings.contact_email} onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })} />
          <input className={inputClass} placeholder="Contact phone" value={settings.contact_phone} onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })} />
          <input className={inputClass} placeholder="Office address" value={settings.contact_address} onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })} />
          <input className={inputClass} placeholder="Business hours" value={settings.business_hours} onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })} />
          <textarea
            className="w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2 font-body text-[12.5px] text-brand-navy outline-none focus:border-brand-royal"
            rows={3}
            placeholder="Short about intro"
            value={settings.about_intro}
            onChange={(e) => setSettings({ ...settings, about_intro: e.target.value })}
          />
        </div>

        <div className="mt-5 border-t border-brand-navy/8 pt-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.highlights_enabled}
              onChange={(e) => setSettings({ ...settings, highlights_enabled: e.target.checked })}
              className="h-4 w-4 rounded border-brand-navy/20"
            />
            <span className="font-body text-[12.5px] text-brand-navy">
              Publish business highlights on the website
            </span>
          </label>
          <p className="mt-1 font-body text-[11px] text-brand-ink/45">
            Leave off until the figures are verified. Highlights stay hidden while this is unchecked.
          </p>

          {settings.highlights.map((highlight, index) => (
            <div key={index} className="mt-2 grid grid-cols-2 gap-2">
              <input
                className={inputClass}
                placeholder="Value (e.g. 6)"
                value={highlight.value}
                onChange={(e) => updateHighlight(index, 'value', e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Label"
                value={highlight.label}
                onChange={(e) => updateHighlight(index, 'label', e.target.value)}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addHighlight}
            className="mt-2 font-body text-[11.5px] font-semibold text-brand-royal"
          >
            + Add highlight
          </button>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 font-body text-[12px] font-bold text-white disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
          Save settings
        </button>
      </form>

      <div className="rounded-2xl border border-brand-navy/10 bg-white p-5">
        <p className="font-heading text-[13.5px] font-semibold text-brand-navy">Client feedback</p>
        <p className="mt-1 font-body text-[11.5px] text-brand-ink/50">
          Only approved testimonials appear on the website. Never add invented reviews.
        </p>

        <form onSubmit={addTestimonial} className="mt-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input className={inputClass} placeholder="Client name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            <input className={inputClass} placeholder="Company" value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} />
          </div>
          <textarea
            className="w-full rounded-lg border border-brand-navy/12 bg-white px-3 py-2 font-body text-[12.5px] text-brand-navy outline-none focus:border-brand-royal"
            rows={2}
            placeholder="Approved quote from the client"
            value={draft.quote}
            onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
          />
          <button type="submit" className="rounded-full bg-brand-orange px-4 py-2 font-body text-[11.5px] font-bold text-brand-navy">
            Add testimonial
          </button>
        </form>

        <div className="mt-4 divide-y divide-brand-navy/6">
          {testimonials.length === 0 ? (
            <p className="py-5 font-body text-[12px] text-brand-ink/45">No testimonials yet.</p>
          ) : null}
          {testimonials.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-3 py-3">
              <div>
                <p className="font-body text-[12.5px] font-semibold text-brand-navy">
                  {item.name}
                  {item.company ? ` · ${item.company}` : ''}
                </p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-brand-ink/60">{item.quote}</p>
                <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-brand-navy/30">
                  {item.approved ? 'published' : 'hidden'}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => approve(item)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    item.approved ? 'bg-emerald-50 text-emerald-600' : 'bg-brand-navy/5 text-brand-navy/40'
                  }`}
                  aria-label="Toggle approval"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeTestimonial(item)}
                  className="text-brand-navy/30 hover:text-red-600"
                  aria-label="Delete testimonial"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}