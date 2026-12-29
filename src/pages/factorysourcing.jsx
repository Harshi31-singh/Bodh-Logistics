import { Cpu, Factory, Package, Shirt, ShoppingBag, Wrench } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import BhutanSourcingSeo from '@/components/sourcing/BhutanSourcingSeo';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
<<<<<<< HEAD
import StepsList from '@/components/site/StepList';
import FaqSection from '@/components/site/FaqSection';
import SourcingRequestForm from '@/components/forms/SourcingRequestForm';
=======
import StepsList from '@/components/site/StepsList';
import FaqSection from '@/components/site/FaqSection';
import SourcingRequestForm from '@/components/forms/sourcerequestform';
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae
import { FAQS, IMAGES } from '@/lib/blog/site';

const STEPS = [
  { title: 'Share the requirement', description: 'Product, specification, quantity, target budget and quality expectations.' },
  { title: 'Manufacturer discovery', description: 'We identify Indian manufacturers whose capability matches the specification.' },
  { title: 'Supplier quotations', description: 'Quotations are collected and recorded against your request for comparison.' },
  { title: 'Proposal and approval', description: 'You receive a consolidated proposal and approve before procurement begins.' },
  { title: 'Procurement and handoff', description: 'Procurement is coordinated and the goods move into the logistics workflow.' },
];

const CATEGORIES = [
  { icon: Shirt, name: 'Apparel & textiles', note: 'Fabrics, garments, home textiles and accessories.' },
  { icon: Package, name: 'Packaging & printing', note: 'Cartons, labels, flexible packaging.' },
  { icon: Cpu, name: 'Electronics & components', note: 'Assemblies, spares and accessories.' },
  { icon: Wrench, name: 'Hardware & tools', note: 'Hand tools, fittings and fabricated parts.' },
  { icon: Factory, name: 'Industrial supplies', note: 'Consumables, safety and workshop inputs.' },
  { icon: ShoppingBag, name: 'Consumer goods', note: 'Houseware, gifts and lifestyle ranges.' },
];

export default function FactorySourcing() {
  return (
    <>
      <Seo
        title="Factory Sourcing from India to Bhutan — Wholesale & Bulk Buying | Bodh Logistics"
        description="Source products from Indian manufacturers and buy wholesale for Bhutan. Supplier discovery, manufacturer sourcing, bulk purchasing and India to Bhutan commercial cargo, with quotations compared on the same terms."
        path="/services/factory-sourcing"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Factory Sourcing', path: '/services/factory-sourcing' },
        ]}
      />

      <PageHero
        breadcrumb="Factory Sourcing"
        eyebrow="Vertical 02 · Business and bulk sourcing"
        title="Source from Indian factories with a documented process."
        description="Tell us the product, the specification and the volume. We identify manufacturers, collect supplier quotations and coordinate procurement — so bulk decisions rest on comparable information."
        image={IMAGES.sourcing}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="The B2B sourcing process"
            title="Built for buyers who need to compare, not just enquire."
            description="Each stage produces something you can act on: a requirement summary, a shortlist, supplier quotations, a consolidated proposal and an approved procurement."
          />
          <StepsList steps={STEPS} />
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Categories"
            title="Product families we structure requests around."
            description="A starting point, not a restriction. If your category is not here, submit the requirement and our team will assess it."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map(({ icon: Icon, name, note }, index) => (
              <Reveal key={name} delay={index * 0.05}>
                <div className="group h-full rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_60px_-40px_rgba(16,43,78,0.5)]">
                  <Icon className="h-5 w-5 text-brand-royal transition-colors group-hover:text-brand-orange" />
                  <h3 className="mt-5 font-heading text-[15px] font-semibold text-brand-navy">{name}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/55">{note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="request" className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Sourcing requirement"
              title="Submit a specification, not a wish list."
              description="The more precise the detail — material, dimensions, tolerance, packaging — the more comparable the supplier quotations will be."
            />
            <div className="mt-8 space-y-4">
              {[
                'Supplier quotations recorded against your request reference',
                'Comparison before you commit to procurement',
                'Procurement coordinated by one team, not one vendor per item',
                'Logistics handoff into the same account',
              ].map((point, index) => (
                <Reveal key={point} delay={index * 0.06}>
                  <p className="flex items-start gap-3 text-[13.5px] leading-relaxed text-brand-ink/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                    {point}
                  </p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.25}>
              <p className="mt-7 rounded-xl border border-brand-navy/10 bg-brand-grey p-4 text-[12.5px] leading-relaxed text-brand-ink/65">
                Quality inspection and third-party certification are only arranged when agreed in writing
                as part of your quotation. We do not advertise services we cannot currently deliver.
              </p>
            </Reveal>
          </div>

          <div className="rounded-[24px] border border-brand-navy/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(16,43,78,0.5)] sm:p-8">
            <p className="label-mono text-brand-royal">Submit sourcing requirement</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">Tell us what to source</h3>
            <div className="mt-6">
              <SourcingRequestForm />
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Sourcing FAQs" title="How sourcing engagements work." />
          <FaqSection items={[FAQS[3], FAQS[4], FAQS[6], FAQS[7]]} />
        </div>
      </section>

      <BhutanSourcingSeo />
    </>
  );
}