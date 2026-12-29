import { Link } from 'react-router-dom';
import { ArrowUpRight, Plane, Truck } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import QuestionList from '@/components/site/QuestionList';
import CtaSection from '@/components/home/CtaSection';
import { BHUTAN_LOCATIONS, BHUTAN_FAQS } from '@/lib/blog/bhutan';
import { IMAGES } from '@/lib/blog/site';

const GATEWAYS = [
  {
    icon: Truck,
    title: 'Road through Phuentsholing',
    copy: 'The main overland gateway for shopping parcels, wholesale stock and construction materials. Transit depends on the border queue and the inland distance to your town.',
  },
  {
    icon: Plane,
    title: 'Air to Paro',
    copy: 'Quoted when the cargo is urgent or high-value. Faster than road, charged at a higher rate per kilogram, and confirmed with an airport-to-door arrangement in writing.',
  },
];

export default function BhutanDelivery() {
  return (
    <>
      <Seo
        title="India to Bhutan Delivery Coverage — Thimphu, Phuentsholing, Paro | Bodh Logistics"
        description="India to Bhutan delivery coverage for Thimphu, Phuentsholing, Paro, Gelephu, Punakha and Samdrup Jongkhar. Road via Phuentsholing or air to Paro, with documentation confirmed before dispatch."
        path="/india-to-bhutan-delivery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'India to Bhutan delivery', path: '/india-to-bhutan-delivery' },
        ]}
        jsonLd={{
          '@type': 'Service',
          name: 'India to Bhutan delivery',
          serviceType: 'Cross-border delivery and cargo movement from India to Bhutan',
          provider: { '@type': 'Organization', name: 'Bodh Logistics' },
          areaServed: BHUTAN_LOCATIONS.map((location) => ({
            '@type': 'City',
            name: location.city,
            containedInPlace: { '@type': 'Country', name: 'Bhutan' },
          })),
          description:
            'Consolidated shopping parcels, wholesale stock and commercial cargo moved from India into Bhutan by road through Phuentsholing or by air to Paro.',
        }}
      />

      <PageHero
        breadcrumb="India to Bhutan delivery"
        eyebrow="Coverage · India → Bhutan"
        title="India to Bhutan delivery coverage."
        description="Six receiving towns, two gateways and one rule: nothing is dispatched until the route, the documents, the transit window and the handover are confirmed in writing."
        image={IMAGES.freight}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Gateways"
            title="How consignments enter Bhutan."
            description="Bhutan is a short lane from India, but the border arrangement and the inland leg decide the real cost and the real transit window."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {GATEWAYS.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="h-full rounded-2xl border border-brand-navy/10 bg-brand-grey p-6">
                  <Icon className="h-5 w-5 text-brand-royal" />
                  <h3 className="mt-4 font-heading text-[15px] font-semibold text-brand-navy">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/60">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Delivery towns"
            title="Where we plan India to Bhutan deliveries."
            description="Each town has a different gateway and inland leg, so coverage is described per destination rather than as one blanket claim."
          />

          <div className="mt-12 space-y-4">
            {BHUTAN_LOCATIONS.map((location, index) => (
              <Reveal key={location.city} delay={index * 0.04}>
                <article className="rounded-2xl border border-brand-navy/10 bg-white p-6 sm:p-8">
                  <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-brand-navy sm:text-2xl">
                        India to {location.city} delivery
                      </h2>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brand-royal/80">
                        {location.region} · {location.gateway}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {location.cargo.map((item) => (
                          <span
                            key={item}
                            className="rounded-md bg-brand-grey px-2 py-1 font-body text-[11px] font-medium text-brand-navy/70"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[13.5px] leading-relaxed text-brand-ink/70">{location.note}</p>
                      <Link
                        to={`/raise-request?destination=${encodeURIComponent('Bhutan')}`}
                        className="mt-4 inline-flex items-center gap-1.5 font-body text-[12.5px] font-bold text-brand-royal"
                      >
                        Request a {location.city} delivery
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Bhutan delivery FAQs"
              title="What to confirm before dispatch."
              description="Documents, transit windows, consolidation and wholesale cargo — the questions that come up most often for India to Bhutan movements."
            />
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <Link
                  to="/shipping-from-india-to-bhutan"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-deep"
                >
                  India to Bhutan shipping
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/shopping-from-india-to-bhutan"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50"
                >
                  Shopping from India to Bhutan
                </Link>
              </div>
            </Reveal>
          </div>
          <QuestionList items={BHUTAN_FAQS} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}