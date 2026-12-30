
import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowUpRight, Info, Plane, Ship, Truck } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import FaqSection from '@/components/site/FaqSection';
import RequirementSection from '@/components/home/RequirementSection';
import { ROUTE_PAGES } from '@/lib/blog/routePages';
import { flagUrl } from '@/lib/blog/countries';
import { IMAGES } from '@/lib/blog/site';

const MODE_ICONS = [Plane, Ship, Truck];

export default function RoutePage() {
  const { country } = useParams();
  const { pathname } = useLocation();

  const slug =
    pathname === '/shipping-from-bhutan-to-india'
      ? 'bhutan-to-india'
      : country || '';

  const page = ROUTE_PAGES[slug];

  useEffect(() => {
    if (page) return undefined;

    const meta = document.createElement('meta');
    meta.setAttribute('name', 'prerender-status-code');
    meta.setAttribute('content', '404');
    document.head.appendChild(meta);

    return () => meta.remove();
  }, [page]);

  if (!page) {
    return (
      <section className="bg-white pb-20 pt-40">
        <div className="container-bodh max-w-xl text-center">
          <p className="label-mono text-brand-royal">Route not published</p>

          <h1 className="mt-4 font-heading text-3xl font-semibold text-brand-navy">
            We have not published this route page yet.
          </h1>

          <p className="mt-4 font-body text-[14px] leading-relaxed text-brand-ink/70">
            We only publish route pages we can describe accurately. Send us the
            origin and destination and we will review feasibility for you.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/raise-request"
              className="rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white hover:bg-brand-deep"
            >
              Raise a request
            </Link>

            <Link
              to="/countries"
              className="rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy hover:border-brand-orange/50"
            >
              View all countries
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        path={page.path}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: page.h1,
              serviceType: 'International shipping and freight forwarding',
              provider: {
                '@type': 'Organization',
                name: 'Bodh Logistics',
              },
              areaServed: {
                '@type': 'Country',
                name: page.to,
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.a,
                },
              })),
            },
          ],
        }}
      />

      <PageHero
        breadcrumb={page.h1}
        eyebrow={`${page.from} → ${page.to}`}
        title={page.h1}
        description={page.intro}
        image={IMAGES.freight}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-bodh grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={flagUrl(page.code, 80)}
                alt={`Flag of ${page.to}`}
                width={40}
                height={30}
                className="h-7 w-10 rounded-[3px] object-cover ring-1 ring-brand-navy/10"
              />

              <p className="font-heading text-lg font-semibold text-brand-navy">
                {page.from} to {page.to}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-brand-orange/25 bg-brand-light/60 p-4">
              <p className="flex items-start gap-2.5 font-body text-[12.5px] leading-relaxed text-brand-ink/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
                Route availability for {page.to} is confirmed by our team per
                shipment. Transit time, documentation and pricing are stated in
                writing in your quotation — nothing on this page is a commitment
                of service.
              </p>
            </div>

            <h2 className="mt-8 font-heading text-xl font-semibold text-brand-navy">
              Shipping services on this route
            </h2>

            <ul className="mt-4 space-y-2.5">
              {page.modes.map((mode, index) => {
                const Icon = MODE_ICONS[index % MODE_ICONS.length];

                return (
                  <li
                    key={mode}
                    className="flex items-start gap-3 rounded-lg border border-brand-navy/10 bg-brand-grey/50 px-4 py-3 font-body text-[13px] text-brand-ink/80"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                    {mode}
                  </li>
                );
              })}
            </ul>

            <h2 className="mt-8 font-heading text-xl font-semibold text-brand-navy">
              Cargo we handle on this corridor
            </h2>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {page.cargo.map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-2 rounded-lg bg-brand-light/60 px-3 py-2.5 font-body text-[12.5px] text-brand-navy"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                  {item}
                </p>
              ))}
            </div>

            <h2 className="mt-8 font-heading text-xl font-semibold text-brand-navy">
              Documentation and clearance
            </h2>

            <p className="mt-3 font-body text-[13px] leading-relaxed text-brand-ink/75">
              {page.customs}
            </p>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-brand-navy/10 bg-brand-grey/60 p-6">
              <p className="label-mono text-brand-deep">Next step</p>

              <h3 className="mt-3 font-heading text-lg font-semibold text-brand-navy">
                Request a quote for {page.to}
              </h3>

              <p className="mt-2 font-body text-[12.5px] leading-relaxed text-brand-ink/70">
                Send the cargo details and we will confirm what is available on
                this route, with the scope written down.
              </p>

              <div className="mt-5 space-y-2.5">
                <Link
                  to={`/raise-request?destination=${encodeURIComponent(page.to)}`}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white hover:bg-brand-deep"
                >
                  Request a quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  to="/get-quote"
                  className="flex items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white px-5 py-3 font-body text-[13px] font-semibold text-brand-navy hover:border-brand-orange/50"
                >
                  Use the quote form
                </Link>

                <Link
                  to="/countries"
                  className="flex items-center justify-center gap-2 px-5 py-2 font-body text-[12px] font-semibold text-brand-ink/70 hover:text-brand-deep"
                >
                  All countries we serve
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-grey py-16 sm:py-20">
        <div className="container-bodh grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Route FAQs"
            title={`${page.to} shipping questions`}
          />
          <FaqSection items={page.faqs} />
        </div>
      </section>

      <RequirementSection
        defaultDestination={page.to}
        defaultService="International Shipping"
      />
    </>
  );
}
