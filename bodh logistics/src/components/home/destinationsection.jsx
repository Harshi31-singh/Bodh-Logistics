import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Plane, Ship, Truck } from 'lucide-react';
import { DESTINATIONS } from '@/lib/blog/site';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

const MODES = [
  { icon: Truck, label: 'Surface corridors' },
  { icon: Ship, label: 'Sea freight' },
  { icon: Plane, label: 'Air freight' },
];

export default function DestinationsSection({ destinations = DESTINATIONS }) {
  return (
    <section id="destinations" className="relative overflow-hidden bg-brand-grey py-20 sm:py-28">
      <div className="container-bodh relative">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Destinations & connectivity"
              title="Routes we are building from India outward."
              description="We publish a destination only once the route and the services behind it are confirmed. Everything shown below is labelled with its current status."
            />

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap gap-2.5">
                {MODES.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-brand-navy/12 bg-white px-4 py-2 font-body text-xs font-semibold text-brand-navy"
                  >
                    <Icon className="h-3.5 w-3.5 text-brand-royal" />
                    {label}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <Link
                to="/destinations"
                className="group mt-8 inline-flex items-center gap-2 font-body text-sm font-bold text-brand-navy"
              >
                View all destinations
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-4">
            {destinations.map((destination, index) => (
              <Reveal key={destination.country} delay={index * 0.08}>
                <div className="group relative overflow-hidden rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-38px_rgba(16,43,78,0.5)]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy font-heading text-[13px] font-bold text-white">
                        {destination.code}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-brand-navy">
                          {destination.country}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1.5 font-body text-xs text-brand-ink/50">
                          <MapPin className="h-3 w-3" />
                          {destination.locations}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] ${
                        destination.status === 'confirmed'
                          ? 'bg-brand-light text-brand-deep'
                          : 'bg-brand-orange/12 text-brand-orange'
                      }`}
                    >
                      {destination.status === 'confirmed' ? 'Confirmed' : 'Proposed route'}
                    </span>
                  </div>

                  <p className="mt-4 font-body text-[13px] text-brand-ink/60">{destination.route}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(destination.services || []).map((service) => (
                      <span
                        key={service}
                        className="rounded-md bg-brand-grey px-2 py-1 font-body text-[11px] font-medium text-brand-navy/70"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-dashed border-brand-navy/20 bg-white/60 p-6">
                <p className="font-heading text-[15px] font-semibold text-brand-navy">
                  Your country not listed?
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/55">
                  Send a freight enquiry with your route and cargo details — we will review feasibility
                  and confirm before quoting.
                </p>
                <Link
                  to="/get-quote"
                  className="mt-4 inline-flex items-center gap-1.5 font-body text-[13px] font-bold text-brand-royal"
                >
                  Request a route review
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}