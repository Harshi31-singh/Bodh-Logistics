import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, Radar, Truck } from 'lucide-react';
import TrackingBox from '@/components/site/TrackingBox';
import Reveal from '@/components/site/reveal';

const MILESTONES = [
  { icon: PackageCheck, label: 'Received at warehouse' },
  { icon: Radar, label: 'Dispatched' },
  { icon: Truck, label: 'Out for delivery' },
];

export default function TrackingSection() {
  return (
    <section id="tracking" className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-60" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-brand-royal/40 blur-[130px]" />

      <div className="container-bodh relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="label-mono flex items-center gap-3 text-brand-orange">
              <span className="inline-block h-px w-8 bg-current opacity-60" />
              Shipment tracking
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-3xl leading-[1.06] text-white sm:text-4xl lg:text-[2.9rem]">
              Your Shipment. Your Visibility.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
              Every shipment carries a reference number. Enter it below to see the milestones our
              operations team has recorded — from booking confirmation through to delivery.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-3">
              {MILESTONES.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-body text-[11px] font-medium text-white/70"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-orange" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[24px] border border-white/12 bg-white/5 p-6 backdrop-blur-md sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              Tracking reference
            </p>
            <TrackingBox variant="dark" className="mt-4" />
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <p className="text-xs text-white/40">Trouble finding your reference?</p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 font-body text-xs font-bold text-brand-orange"
              >
                Contact support
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}