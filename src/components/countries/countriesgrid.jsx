
import { useMemo } from 'react';
import CountryCard from './CountryCard';
import { groupByRegion } from '@/lib/blog/countries';

export default function CountriesGrid({
  countries = [],
  origin = 'India',
}) {
  const groups = useMemo(
    () => groupByRegion(countries),
    [countries]
  );

  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <div key={group.region}>
          <div className="flex items-center gap-4">
            <h3 className="font-heading text-lg font-semibold text-brand-navy">
              {group.region}
            </h3>

            <span className="h-px flex-1 bg-brand-navy/10" />

            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-ink/50">
              {group.items.length} countries
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {group.items.map((item) => (
              <CountryCard
                key={item.code}
                destination={item}
                origin={origin}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
