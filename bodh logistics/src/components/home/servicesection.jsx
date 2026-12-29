import { Link } from 'react-router-dom';
import { ArrowUpRight, Factory, Ship, ShoppingBag } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { SERVICES } from '@/lib/blog/site';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

const ICONS = { 'shop-from-india': ShoppingBag, 'factory-sourcing': Factory, 'international-logistics': Ship };

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-28">
      <div className="container-bodh">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Three verticals · One platform"
            title="Everything you need to trade with India, in one place."
            description="Each service can be used on its own, or connected so a purchase, a sourcing order and a freight booking share the same records and reference numbers."
          />
          <Reveal delay={0.15}>
            <Link
              to="/get-quote"
              className="group inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:bg-brand-grey"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.slug];
            return (
              <Reveal key={service.slug} delay={index * 0.08}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-brand-navy/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-navy/20 hover:shadow-[0_32px_70px_-40px_rgba(16,43,78,0.55)]">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-brand-navy/10 to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-navy backdrop-blur">
                      {service.eyebrow}
                    </span>
                    <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange text-brand-navy shadow-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-semibold text-brand-navy">{service.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-ink/65">{service.short}</p>

                    <div className="mt-6 flex items-center gap-4 border-t border-brand-navy/10 pt-5">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 font-body text-[13px] font-bold text-brand-navy transition-colors hover:text-brand-royal"
                      >
                        Learn More
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <span className="h-3 w-px bg-brand-navy/15" />
                      <Link
                        to={`/get-quote?service=${service.slug}`}
                        className="font-body text-[13px] font-semibold text-brand-ink/50 transition-colors hover:text-brand-navy"
                      >
                        Get a Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}