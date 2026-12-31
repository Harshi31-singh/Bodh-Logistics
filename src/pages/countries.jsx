import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowUpRight, Info } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import CountriesGrid from '@/components/countries/CountriesGrid';
import CtaSection from '@/components/home/ctasection';
import useDestinations from '@/hooks/usedestination';
import { IMAGES } from '@/lib/blog/site';

export default function Countries() {
  const destinations = useDestinations();

  return (
    <>
      <Seo
        title="Countries We Serve — From India to the World | Bodh Logistics"
        description="62 destinations across Asia, the Middle East, Europe, the Americas, Africa and Oceania. Check India shipping routes, request route availability and get a documented quote."
        path="/countries"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Countries served by Bodh Logistics',
          numberOfItems: destinations.length,
          itemListElement: destinations.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.country,
          })),
        }}
      />

      <PageHero
        breadcrumb="Countries We Serve"
        eyebrow="Network"
        title="From India to the World — Countries We Serve"
        description={`${destinations.length} intended service destinations across seven regions. Each country shows its route and current status: routes marked confirmed are operational, everything else is reviewed individually before we quote.`}
        image={IMAGES.hero}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-bodh">
          <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-brand-orange/25 bg-brand-light/60 p-5 sm:flex-row sm:items-center">
            <Info className="h-5 w-5 shrink-0 text-brand-deep" />
            <p className="font-body text-[12.5px] leading-relaxed text-brand-ink/80">
              These are intended destinations, not automatically confirmed operational routes. A route
              is marked <strong className="font-semibold text-brand-navy">confirmed</strong> only after
              our team has verified the transport, documentation and receiving arrangements. Where it
              is not confirmed, the card invites you to request route availability.
            </p>
          </div>

          <CountriesGrid countries={destinations} />
        </div>
      </section>

      <section className="bg-brand-grey py-16 sm:py-20">
        <div className="container-bodh grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHeading
            eyebrow="Both directions"
            title="Not only India-origin shipments."
            description="Reverse corridors are accepted as enquiries too. Bhutan to India shipping, cargo and product transportation are handled as customised solutions rather than a fixed product."
          />
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-brand-navy/10 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <ArrowLeftRight className="h-4 w-4 text-brand-orange" />
                <p className="font-heading text-[15px] font-semibold text-brand-navy">
                  Reverse &amp; custom corridors
                </p>
              </div>
              <ul className="mt-4 space-y-2 font-body text-[12.5px] text-brand-ink/75">
                {[
                  'Bhutan to India shipping and cargo',
                  'Cross-border product transportation',
                  'Customised origin–destination combinations',
                  'Other routes reviewed on request',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/shipping-from-bhutan-to-india"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-5 py-2.5 font-body text-[12.5px] font-bold text-white hover:bg-brand-deep"
              >
                Bhutan to India shipping
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}