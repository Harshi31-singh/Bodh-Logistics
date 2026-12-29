import { Link } from 'react-router-dom';
import { ArrowUpRight, Boxes, Factory, PackageSearch, Truck, Warehouse } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

const CAPABILITIES = [
  {
    icon: PackageSearch,
    title: 'Supplier discovery in India',
    copy: 'We identify Indian suppliers whose capability matches your specification, so you compare manufacturers rather than search results.',
  },
  {
    icon: Factory,
    title: 'Indian manufacturers for Bhutan businesses',
    copy: 'Manufacturer discovery by product family and cluster, with capability checked against what you actually need to buy.',
  },
  {
    icon: Warehouse,
    title: 'Wholesale procurement',
    copy: 'Supplier quotations recorded against one reference, put on the same terms so the comparison is real.',
  },
  {
    icon: Boxes,
    title: 'Bulk purchasing from India',
    copy: 'Volume buying coordinated from specification through to a consolidated consignment, with packing planned for freight.',
  },
  {
    icon: Truck,
    title: 'India to Bhutan commercial cargo',
    copy: 'Road via Phuentsholing or air to Paro, with documentation confirmed before dispatch rather than at the border.',
  },
];

export default function BhutanSourcingSection() {
  return (
    <section id="factory-sourcing-bhutan" className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-50" />
      <div className="container-bodh relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              tone="light"
              eyebrow="India → Bhutan · Business sourcing"
              title="Factory sourcing and wholesale buying from India."
              description="For Bhutanese retailers, distributors and businesses buying in volume: a documented sourcing process from specification to commercial cargo, instead of a pile of uncomparable supplier quotes."
            />
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap gap-2.5">
                <Link
                  to="/services/factory-sourcing"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-deep"
                >
                  Factory sourcing service
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/raise-request"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-body text-[13px] font-semibold text-white transition-colors hover:border-brand-orange/60"
                >
                  Submit a sourcing requirement
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {CAPABILITIES.map(({ icon: Icon, title, copy }, index) => (
              <Reveal
                key={title}
                delay={index * 0.05}
                className={index === CAPABILITIES.length - 1 ? 'sm:col-span-2' : ''}
              >
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <Icon className="h-4 w-4 text-brand-orange" />
                  <h3 className="mt-4 font-heading text-[14.5px] font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/55">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}