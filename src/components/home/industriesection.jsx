import { Cpu, Cog, Factory, Package, Shirt, ShoppingBag, Store, Wrench } from 'lucide-react';
import { INDUSTRIES } from '@/lib/blog/site';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

const ICONS = {
  factory: Factory,
  store: Store,
  package: Package,
  shirt: Shirt,
  cpu: Cpu,
  wrench: Wrench,
  cog: Cog,
  'shopping-bag': ShoppingBag,
};

export default function IndustriesSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-bodh">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Sectors where Indian supply meets international demand."
          description="These are the categories our buying, sourcing and freight workflows are structured around. If your category is not listed, the enquiry still reaches our team."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, index) => {
            const Icon = ICONS[industry.icon];
            return (
              <Reveal key={industry.name} delay={index * 0.04}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-navy/20 hover:bg-brand-navy">
                  <Icon className="h-6 w-6 text-brand-royal transition-colors duration-500 group-hover:text-brand-orange" />
                  <h3 className="mt-6 font-heading text-[15px] font-semibold text-brand-navy transition-colors duration-500 group-hover:text-white">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/55 transition-colors duration-500 group-hover:text-white/55">
                    {industry.note}
                  </p>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-orange transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}