import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import { BHUTAN_LOCATIONS } from '@/lib/blog/bhutan';

export default function BhutanCoverageSection() {
  return (
    <section id="bhutan-delivery-coverage" className="bg-white py-20 sm:py-28">
      <div className="container-bodh">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="India → Bhutan · Delivery coverage"
            title="India to Bhutan delivery coverage."
            description="Consignments are planned around six receiving towns, each with its own gateway and inland leg. Tell us your town and we confirm the arrangement in writing before dispatch — we do not publish coverage we cannot describe."
          />
          <Reveal delay={0.15}>
            <Link
              to="/india-to-bhutan-delivery"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50"
            >
              Full coverage details
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BHUTAN_LOCATIONS.map((location, index) => (
            <Reveal key={location.city} delay={index * 0.05}>
              <div className="group h-full rounded-2xl border border-brand-navy/10 bg-brand-grey p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-orange/40 hover:bg-white hover:shadow-[0_26px_60px_-40px_rgba(16,43,78,0.4)]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-brand-orange" />
                  <h3 className="font-heading text-[16px] font-semibold text-brand-navy">
                    India to {location.city} delivery
                  </h3>
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-royal/80">
                  {location.gateway}
                </p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-brand-ink/60">{location.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-3xl text-[12px] leading-relaxed text-brand-ink/50">
            Coverage listed here is the India to Bhutan service area we accept enquiries for. Each
            consignment is confirmed individually — route, documents, transit window and handover — before
            anything is dispatched.
          </p>
        </Reveal>
      </div>
    </section>
  );
}