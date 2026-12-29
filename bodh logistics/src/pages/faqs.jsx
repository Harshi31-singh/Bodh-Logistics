import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import FaqSection from '@/components/site/FaqSection';
import CtaSection from '@/components/home/CtaSection';
import { FAQS } from '@/lib/blog/site';
import { BHUTAN_FAQS } from '@/lib/blog/bhutan';

const GROUPS = [
  { title: 'Shopping & purchasing', items: [FAQS[0], FAQS[1], FAQS[2]] },
  { title: 'Factory sourcing', items: [FAQS[3], FAQS[4]] },
  { title: 'Warehouse, consolidation & tracking', items: [FAQS[5], FAQS[6]] },
  { title: 'Documents, payments & destinations', items: [FAQS[7], FAQS[8], FAQS[9]] },
  { title: 'Shopping and shipping to Bhutan', items: BHUTAN_FAQS },
];

export default function Faqs() {
  return (
    <>
      <Seo
        title="FAQs — Shopping, Sourcing and Shipping from India to Bhutan | Bodh Logistics"
        description="Answers on buying from Indian websites, importing into Bhutan, factory sourcing, consolidation, documents and payments — the questions first-time buyers ask most often."
        path="/faqs"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQs', path: '/faqs' },
        ]}
      />

      <PageHero
        breadcrumb="FAQs"
        eyebrow="Frequently asked questions"
        title="Everything a first-time buyer asks us."
        description="Shopping, sourcing, warehousing, consolidation, documentation, payments and destination coverage — answered plainly."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-bodh max-w-4xl space-y-14">
          {GROUPS.map((group, index) => (
            <div key={group.title}>
              <p className="label-mono flex items-center gap-3 text-brand-royal">
                <span className="font-mono text-brand-orange">{String(index + 1).padStart(2, '0')}</span>
                <span className="inline-block h-px w-8 bg-brand-navy/20" />
                {group.title}
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">{group.title}</h2>
              <div className="mt-5">
                <FaqSection items={group.items} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}