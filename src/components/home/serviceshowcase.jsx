import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { SERVICES } from '@/lib/blog/site';
import Reveal from '@/components/site/Reveal';

const CTA_LABEL = {
  'shop-from-india': 'Start Shopping Request',
  'factory-sourcing': 'Submit Sourcing Requirement',
  'international-logistics': 'Request Logistics Quote',
};

export default function ServiceShowcase() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-bodh space-y-20 sm:space-y-28">
        {SERVICES.map((service, index) => (
          <div
            key={service.slug}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
            }`}
          >
            <Reveal>
              <div className="group relative overflow-hidden rounded-[24px]">
                <Image
                  src={service.image}
                  alt={service.name}
                  className="h-[320px] w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/45 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/60">
                    {service.eyebrow}
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-white">{service.name}</p>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <p className="label-mono text-brand-royal">{service.eyebrow}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h3 className="mt-4 text-balance text-2xl font-semibold leading-[1.12] text-brand-navy sm:text-[2rem]">
                  {service.name}
                </h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-[15px] leading-relaxed text-brand-ink/65">{service.long}</p>
              </Reveal>
              <ul className="mt-7 space-y-3">
                {service.bullets.map((bullet, bulletIndex) => (
                  <Reveal key={bullet} delay={0.14 + bulletIndex * 0.05}>
                    <li className="flex items-start gap-3 text-sm text-brand-ink/70">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-royal">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {bullet}
                    </li>
                  </Reveal>
                ))}
              </ul>
              <Reveal delay={0.3}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-3 font-body text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-royal"
                  >
                    {CTA_LABEL[service.slug]}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/services/${service.slug}#faqs`}
                    className="font-body text-[13px] font-semibold text-brand-ink/50 transition-colors hover:text-brand-navy"
                  >
                    Read the FAQs
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}