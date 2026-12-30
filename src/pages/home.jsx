
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import Seo from '@/components/site/Seo';
import Hero from '@/components/home/hero';
import Marquee from '@/components/site/Marquee';

import ServicesSection from '@/components/home/servicesection';
import BhutanShoppingSection from '@/components/home/bhutanshoppingsection';
import BhutanPlatformsSection from '@/components/home/bhutanplatformsection';
import BhutanSourcingSection from '@/components/home/bhutansourcingsection';
import BhutanCoverageSection from '@/components/home/bhutancoveragesection';
import WhySection from '@/components/home/whysection';
import ProcessSection from '@/components/home/processection';
import ServiceShowcase from '@/components/home/serviceshowcase';
import TrackingSection from '@/components/home/trackinsection';
import IndustriesSection from '@/components/home/industriesection';
import BusinessHighlights from '@/components/home/bussinesshighlights';
import BrandShowcase from '@/components/home/bhutanshowcase';
import GlobalFlight from '@/components/home/globalflight';
import CountriesSection from '@/components/home/countriessection';
import RoutesSection from '@/components/home/routesection';
import TransportModes from '@/components/home/transportmode';

import RequirementSection from '@/components/home/requirementsection';
import FaqSection from '@/components/site/FaqSection';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import { FAQS } from '@/lib/blog/site';

const MARQUEE_ITEMS = [
  'India to the World',
  'Shop from India',
  'Factory Sourcing',
  'International Logistics',
  'Global Connectivity',
];

const SERVICE_MARQUEE = [
  'Buy from Indian stores',
  'Source from manufacturers',
  'Consolidate at our warehouse',
  'Move cargo across borders',
  'Track every milestone',
];

export default function Home() {
  return (
    <>
      <Seo
        title="Shop from India & Get It Delivered to Bhutan | Bodh Logistics"
        description="Buy from Amazon India, Flipkart, Myntra, Meesho and Ajio and have your order delivered to Bhutan. Source from Indian factories, move cargo by road or air, and approve a written quotation before anything is bought."
        path="/"
        jsonLd={[
          {
            '@type': 'Organization',
            name: 'Bodh Logistics',
            url: 'https://bodh-logisticscom.base44.app/',
            description:
              'India-based shopping, factory sourcing and logistics partner: buy from Indian websites, source from Indian manufacturers and move cargo to Bhutan and worldwide.',
            areaServed: [
              { '@type': 'Country', name: 'Bhutan' },
              { '@type': 'Country', name: 'India' },
              'Worldwide',
            ],
            telephone: '+919731733771',
          },
          {
            '@type': 'Service',
            name: 'Shopping, factory sourcing and logistics from India to Bhutan',
            serviceType:
              'Purchasing assistance, factory sourcing and cross-border cargo movement from India to Bhutan',
            provider: {
              '@type': 'Organization',
              name: 'Bodh Logistics',
            },
            areaServed: {
              '@type': 'Country',
              name: 'Bhutan',
            },
          },
        ]}
      />

      <Hero />

      <Marquee
        items={MARQUEE_ITEMS}
        duration={38}
        variant="dark"
      />

      <ServicesSection />
      <BhutanShoppingSection />
      <BhutanPlatformsSection />
      <BhutanSourcingSection />
      <BhutanCoverageSection />
      <BrandShowcase />
      <WhySection />
      <ProcessSection />
      <ServiceShowcase />

      <Marquee
        items={SERVICE_MARQUEE}
        duration={52}
        variant="light"
      />

      <GlobalFlight />
      <CountriesSection />
      <RoutesSection />
      <TransportModes tone="light" />
      <TrackingSection />
      <IndustriesSection />
      <BusinessHighlights />

      <section className="bg-brand-grey py-20 sm:py-28">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions, answered"
              title="The practical details, before you commit."
              description="Shopping, sourcing, warehousing, consolidation, documents and payments — explained without the sales language."
            />

            <Reveal delay={0.2}>
              <Link
                to="/faqs"
                className="group mt-8 inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-white px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:bg-white/70"
              >
                All FAQs
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <FaqSection items={FAQS.slice(0, 6)} />
        </div>
      </section>

      <RequirementSection />
    </>
  );
}
