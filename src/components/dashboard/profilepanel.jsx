import { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { base44 } from '@/api/base44client';
import { useToast } from '@/components/ui/use-toast';

const inputClass =
  'h-11 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-sm text-brand-navy outline-none transition-colors focus:border-brand-royal';

export default function ProfilePanel({ user }) {
  const { toast } = useToast();
  const saved = user?.data || {};
  const [form, setForm] = useState({ phone: '', company: '', country: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setForm({
      phone: saved.phone || '',
      company: saved.company || '',
      country: saved.country || '',
    });
  }, [user?.id]);

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      await base44.auth.updateMe(form);
      toast({ title: 'Profile updated' });
    } catch (error) {
      toast({ title: 'Could not save profile', description: error.message, variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-brand-navy/10 bg-white p-6">
        <p className="label-mono text-brand-royal">Account</p>
        <h3 className="mt-3 font-heading text-lg font-semibold text-brand-navy">
          {user?.full_name || 'Your account'}
        </h3>
        <dl className="mt-5 space-y-3 text-[13px]">
          <div className="flex justify-between gap-4 border-b border-brand-navy/6 pb-3">
            <dt className="text-brand-ink/50">Email</dt>
            <dd className="text-right font-medium text-brand-navy">{user?.email}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-brand-navy/6 pb-3">
            <dt className="text-brand-ink/50">Account type</dt>
            <dd className="text-right font-medium capitalize text-brand-navy">{user?.role || 'user'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-brand-ink/50">Member since</dt>
            <dd className="text-right font-medium text-brand-navy">
              {user?.created_date
                ? new Date(user.created_date).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })
                : '—'}
            </dd>
          </div>
        </dl>
      </div>

      <form onSubmit={save} className="rounded-2xl border border-brand-navy/10 bg-white p-6">
        <p className="label-mono text-brand-royal">Contact preferences</p>
        <div className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1.5 block font-body text-[12px] font-semibold text-brand-navy">Phone / WhatsApp</span>
            <input className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-body text-[12px] font-semibold text-brand-navy">Company</span>
            <input className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-body text-[12px] font-semibold text-brand-navy">Destination country</span>
            <input className={inputClass} value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
          </label>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 font-body text-[12.5px] font-bold text-white disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save profile
        </button>
      </form>
    </div>
  );
}