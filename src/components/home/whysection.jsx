import { ClipboardList, Headset, Layers, Link2, Radar, Search } from 'lucide-react';
import { BENEFITS } from '@/lib/blog/site';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

const ICONS = {
  layers: Layers,
  link: Link2,
  search: Search,
  radar: Radar,
  headset: Headset,
  clipboard: ClipboardList,
};

export default function WhySection() {
  return (
    <section className="relative overflow-hidden bg-brand-grey py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 hairline-grid-dark opacity-70" />
      <div className="container-bodh relative">
        <SectionHeading
          eyebrow="Why Bodh Logistics"
          title="A single operating layer between Indian supply and your destination."
          description="Built around the practical steps of buying, sourcing and moving goods — not around disconnected service brochures."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-brand-navy/10 bg-brand-navy/10 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => {
            const Icon = ICONS[benefit.icon];
            return (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <div className="group h-full bg-white p-7 transition-colors duration-500 hover:bg-white">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-royal transition-all duration-500 group-hover:bg-brand-navy group-hover:text-brand-orange">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-[17px] font-semibold leading-snug text-brand-navy">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-ink/60">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}