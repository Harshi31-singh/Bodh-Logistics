
import { Cpu, Factory, Package, Shirt, ShoppingBag, Wrench } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import StepsList from '@/components/site/StepsList';
import FaqSection from '@/components/site/FaqSection';
import SourcingRequestForm from '@/components/forms/sourcerequestform';
import BhutanSourcingSeo from '@/components/sourcing/BhutanSourcingSeo';
import { FAQS, IMAGES } from '@/lib/blog/site';

const STEPS = [
  {
    title: 'Share your requirement',
    description: 'Tell us the product, specifications, quantity and budget.',
  },
  {
    title: 'Find Indian manufacturers',
    description: 'We identify suitable manufacturers and suppliers in India.',
  },
  {
    title: 'Compare quotations',
    description: 'We collect supplier quotations for comparison.',
  },
  {
    title: 'Approve your proposal',
    description: 'Review the proposal and approve before procurement.',
  },
  {
    title: 'Procurement and delivery',
    description: 'We coordinate procurement and logistics towards Bhutan.',
  },
];

const CATEGORIES = [
  {
    icon: Shirt,
    name: 'Apparel & Textiles',
    note: 'Clothing, fabrics and accessories.',
  },
  {
    icon: Package,
    name: 'Packaging & Printing',
    note: 'Cartons, labels and packaging.',
  },
  {
    icon: Cpu,
    name: 'Electronics',
    note: 'Electronic products and components.',
  },
  {
    icon: Wrench,
    name: 'Hardware & Tools',
    note: 'Tools, fittings and industrial parts.',
  },
  {
    icon: Factory,
    name: 'Industrial Supplies',
    note: 'Workshop and factory supplies.',
  },
  {
    icon: ShoppingBag,
    name: 'Consumer Goods',
    note: 'Household and lifestyle products.',
  },
];

export default function FactorySourcing() {
  return (
    <>
      <Seo
        title="Factory Sourcing from India to Bhutan | Bodh Logistics"
        description="Find Indian manufacturers, compare wholesale quotations and coordinate factory sourcing and delivery to Bhutan with Bodh Logistics."
        path="/services/factory-sourcing"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          {
            name: 'Factory Sourcing',
            path: '/services/factory-sourcing',
          },
        ]}
      />

      <PageHero
        breadcrumb="Factory Sourcing"
        eyebrow="Business and bulk sourcing"
        title="Source directly from Indian factories."
        description="Helping Bhutan businesses discover Indian manufacturers, compare quotations and coordinate bulk procurement and logistics."
        image={IMAGES.sourcing}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Our sourcing process"
            title="From manufacturer discovery to delivery."
            description="A structured sourcing process for businesses buying products from India."
          />
          <StepsList steps={STEPS} />
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Product categories"
            title="What can you source from India?"
            description="Explore product categories for wholesale and bulk sourcing."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map(({ icon: Icon, name, note }, index) => (
              <Reveal key={name} delay={index * 0.05}>
                <div className="group h-full rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
                  <Icon className="h-5 w-5 text-brand-royal group-hover:text-brand-orange" />

                  <h3 className="mt-5 font-heading text-[15px] font-semibold text-brand-navy">
                    {name}
                  </h3>

                  <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/55">
                    {note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="request" className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Start sourcing"
              title="Tell us what you want to source."
              description="Share your product requirements and our team will review suitable sourcing options in India for delivery towards Bhutan."
            />
          </div>

          <div className="rounded-[24px] border border-brand-navy/10 bg-white p-6 shadow-lg sm:p-8">
            <p className="label-mono text-brand-royal">
              Sourcing enquiry
            </p>

            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">
              Submit your requirement
            </h3>

            <div className="mt-6">
              <SourcingRequestForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Factory sourcing FAQs"
          />
          <FaqSection items={[FAQS[3], FAQS[4], FAQS[6], FAQS[7]]} />
        </div>
      </section>

      <BhutanSourcingSeo />
    </>
  );
}
