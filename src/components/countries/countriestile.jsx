import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
<<<<<<< HEAD
import { flagUrl } from '@/lib/countries';
=======
import { flagUrl } from '@/lib/blog/countries';
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae

/** Dense country tile used where the full list of destinations is shown. */
export default function CountryTile({ destination }) {
  const confirmed = destination.status === 'confirmed';
  const slug = String(destination.country || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return (
    <Link
      to={`/raise-request?destination=${encodeURIComponent(destination.country)}`}
      className="group flex items-center gap-2.5 rounded-xl border border-brand-navy/10 bg-white px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-orange/50 hover:bg-brand-light/40"
      title={
        confirmed
          ? `${slug} route confirmed`
          : `Request route availability for ${destination.country}`
      }
    >
      <img
        src={flagUrl(destination.code, 40)}
        alt=""
        loading="lazy"
        width={22}
        height={16}
        className="h-4 w-6 shrink-0 rounded-[2px] object-cover ring-1 ring-brand-navy/10"
      />
      <span className="min-w-0 flex-1 truncate font-body text-[12px] font-medium text-brand-navy">
        {destination.country}
      </span>
      {confirmed ? <CheckCircle2 className="h-3 w-3 shrink-0 text-brand-orange" /> : null}
    </Link>
  );
}