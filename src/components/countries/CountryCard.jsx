
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock3 } from 'lucide-react';
import { flagUrl } from '@/lib/blog/countries';
import { pathForCountry } from '@/lib/blog/routes';

/**
 * One destination card. A route is only labelled "confirmed" when an admin has
 * marked it so in the database; everything else invites an availability request.
 */
export default function CountryCard({
  destination,
  origin = 'India',
  compact = false,
}) {
  const confirmed = destination.status === 'confirmed';
  const detailPath = pathForCountry(destination.country);

  return (
    <div
      className={`group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/40 hover:shadow-[0_20px_44px_-32px_rgba(244,119,33,0.65)] ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex items-start gap-3">
        <img
          src={flagUrl(destination.code, 80)}
          alt={`Flag of ${destination.country}`}
          loading="lazy"
          width={32}
          height={24}
          className="mt-0.5 h-6 w-8 shrink-0 rounded-[3px] object-cover ring-1 ring-brand-navy/10"
        />

        <div className="min-w-0">
          <h3 className="truncate font-heading text-[15px] font-semibold text-brand-navy">
            {destination.country}
          </h3>

          <p className="mt-0.5 truncate font-body text-[11.5px] text-brand-ink/60">
            {destination.route || `${origin} → ${destination.country}`}
          </p>
        </div>
      </div>

      <p
        className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-body text-[10.5px] font-semibold ${
          confirmed
            ? 'bg-brand-light text-brand-deep'
            : 'bg-brand-grey text-brand-ink/70'
        }`}
      >
        {confirmed ? (
          <CheckCircle2 className="h-3 w-3" />
        ) : (
          <Clock3 className="h-3 w-3" />
        )}

        {confirmed
          ? 'Route confirmed'
          : 'Request Route Availability'}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4">
        {detailPath ? (
          <Link
            to={detailPath}
            className="inline-flex items-center gap-1 font-body text-[11.5px] font-bold text-brand-royal hover:text-brand-deep"
          >
            View shipping details
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        ) : null}

        <Link
          to={`/raise-request?destination=${encodeURIComponent(
            destination.country
          )}`}
          className="inline-flex items-center gap-1 font-body text-[11.5px] font-semibold text-brand-ink/70 hover:text-brand-royal"
        >
          Request quote
        </Link>
      </div>
    </div>
  );
}
