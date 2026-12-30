
import { useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StatusBadge from '@/components/dashboard/StatusBadge';
import { useToast } from '@/components/ui/use-toast';
import { REGIONS } from '@/lib/blog/countries';

const inputClass =
  'h-10 w-full rounded-lg border border-brand-navy/12 bg-white px-3 font-body text-[12.5px] text-brand-navy outline-none focus:border-brand-royal';

export default function AdminDestinations() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    country: '',
    code: '',
    region: 'Asia',
    status: 'proposed',
    route: '',
    locations: '',
    services: 'Shop from India, Factory sourcing, International logistics',
  });

  const load = useCallback(async () => {
    const page = await base44.entities.Destination.filter(
      {},
      { sort: 'order', limit: 100 }
    );
    setRows(page.items ?? page ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = async (event) => {
    event.preventDefault();

    if (!form.country.trim() || !form.code.trim()) {
      toast({
        title: 'Country and code are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      await base44.entities.Destination.create({
        country: form.country.trim(),
        code: form.code.trim().toUpperCase(),
        region: form.region,
        status: form.status,
        route: form.route,
        locations: form.locations,
        services: form.services
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        active: true,
        order: rows.length,
      });

      setForm({
        country: '',
        code: '',
        region: 'Asia',
        status: 'proposed',
        route: '',
        locations: '',
        services: 'Shop from India, Factory sourcing, International logistics',
      });

      await load();
      toast({ title: 'Destination added' });
    } catch (error) {
      toast({
        title: 'Could not add destination',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const toggleActive = async (destination) => {
    try {
      await base44.entities.Destination.update(destination.id, {
        active: !destination.active,
      });
      await load();
    } catch (error) {
      toast({
        title: 'Could not update destination',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const setStatus = async (destination, status) => {
    try {
      await base44.entities.Destination.update(destination.id, { status });
      await load();
    } catch (error) {
      toast({
        title: 'Could not update status',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const remove = async (destination) => {
    try {
      await base44.entities.Destination.delete(destination.id);
      await load();
      toast({ title: 'Destination removed' });
    } catch (error) {
      toast({
        title: 'Could not remove destination',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr] xl:items-start">
      <div className="overflow-hidden rounded-2xl border border-brand-navy/10 bg-white">
        {rows.length === 0 ? (
          <p className="px-5 py-10 text-center font-body text-[12.5px] text-brand-ink/50">
            No destinations configured.
          </p>
        ) : null}

        {rows.map((destination) => (
          <div
            key={destination.id}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-navy/6 px-5 py-4 last:border-0"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-[13.5px] font-semibold text-brand-navy">
                  {destination.country}
                </span>
                <span className="font-mono text-[10px] text-brand-navy/35">
                  {destination.code}
                </span>
                <StatusBadge
                  status={destination.status}
                  label={destination.status}
                />
                {!destination.active ? (
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-red-500">
                    hidden
                  </span>
                ) : null}
              </div>

              <p className="mt-1 font-body text-[12px] text-brand-ink/55">
                {destination.route}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <select
                className="h-9 rounded-lg border border-brand-navy/12 bg-white px-2 font-body text-[11.5px] text-brand-navy"
                value={destination.status}
                onChange={(e) => setStatus(destination, e.target.value)}
              >
                <option value="proposed">proposed</option>
                <option value="confirmed">confirmed</option>
              </select>

              <button
                type="button"
                onClick={() => toggleActive(destination)}
                className="rounded-full border border-brand-navy/15 px-3 py-1.5 font-body text-[11px] font-semibold text-brand-navy"
              >
                {destination.active ? 'Hide' : 'Show'}
              </button>

              <button
                type="button"
                onClick={() => remove(destination)}
                className="text-brand-navy/30 transition-colors hover:text-red-600"
                aria-label="Remove destination"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={add}
        className="rounded-2xl border border-brand-navy/10 bg-white p-5"
      >
        <p className="font-heading text-[13.5px] font-semibold text-brand-navy">
          Add destination
        </p>

        <div className="mt-3 space-y-2">
          <input
            className={inputClass}
            placeholder="Country"
            value={form.country}
            onChange={(e) =>
              setForm({ ...form, country: e.target.value })
            }
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              className={inputClass}
              placeholder="Code (e.g. NP)"
              value={form.code}
              onChange={(e) =>
                setForm({ ...form, code: e.target.value })
              }
            />

            <select
              className={inputClass}
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="proposed">Proposed</option>
              <option value="confirmed">Confirmed</option>
            </select>
          </div>

          <select
            className={inputClass}
            value={form.region}
            onChange={(e) =>
              setForm({ ...form, region: e.target.value })
            }
          >
            {REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>

          <input
            className={inputClass}
            placeholder="Route description"
            value={form.route}
            onChange={(e) =>
              setForm({ ...form, route: e.target.value })
            }
          />

          <input
            className={inputClass}
            placeholder="Locations served"
            value={form.locations}
            onChange={(e) =>
              setForm({ ...form, locations: e.target.value })
            }
          />

          <input
            className={inputClass}
            placeholder="Services (comma separated)"
            value={form.services}
            onChange={(e) =>
              setForm({ ...form, services: e.target.value })
            }
          />
        </div>

        <button
          type="submit"
          className="mt-3 w-full rounded-full bg-brand-navy px-4 py-2.5 font-body text-[12px] font-bold text-white"
        >
          Add destination
        </button>
      </form>
    </div>
  );
}
