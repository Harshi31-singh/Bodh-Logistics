import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Plane, Ship, Truck } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
<<<<<<< HEAD
import CountryTile from '@/components/countries/CountryTile';
=======
import CountryTile from '@/components/countries/countriestile';
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae
import useDestinations from '@/hooks/usedestination';
import { REGIONS } from '@/lib/blog/countries';

export default function CountriesSection() {
  const destinations = useDestinations();

  return (
    <section id="countries" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 hairline-grid-dark opacity-70" />
      <div className="container-bodh relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Countries we serve"
            title="From India to the World — Countries We Serve"
            description={`${destinations.length} destinations across ${REGIONS.length} regions, with air, sea and road options reviewed per route. Each one is an intended service destination: availability is confirmed by our team before any booking is accepted.`}
          />
          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: Plane, label: 'Air' },
                { icon: Ship, label: 'Sea' },
                { icon: Truck, label: 'Road' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-brand-grey px-4 py-2 font-body text-xs font-semibold text-brand-navy"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-orange" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {destinations.map((destination, index) => (
            <Reveal key={destination.code || destination.country} delay={Math.min(index * 0.012, 0.3)}>
              <CountryTile destination={destination} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-brand-orange/25 bg-brand-light/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-3 font-body text-[13px] leading-relaxed text-brand-ink/80">
            <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
            Don&apos;t see your country? Send a request with your origin and destination — we review
            every route enquiry individually.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/countries"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-navy/15 bg-white px-4 py-2.5 font-body text-[12.5px] font-semibold text-brand-navy hover:border-brand-orange/50"
            >
              View all countries
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/raise-request"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-4 py-2.5 font-body text-[12.5px] font-bold text-white hover:bg-brand-deep"
            >
              Raise a request
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}