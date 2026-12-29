import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import QuestionList from '@/components/site/QuestionList';
import { BHUTAN_FAQS } from '@/lib/blog/bhutan';

const PILLARS = [
  {
    title: 'Supplier discovery in India',
    copy: 'We match your specification to Indian manufacturing clusters, then shortlist suppliers whose capability fits — rather than handing you a list of search results.',
  },
  {
    title: 'Indian manufacturers for Bhutan businesses',
    copy: 'Manufacturer capability is checked against your material, tolerance, packing and volume before any quotation is collected.',
  },
  {
    title: 'Wholesale procurement',
    copy: 'Supplier quotations are recorded against one request reference and put on identical terms so the comparison is genuinely comparable.',
  },
  {
    title: 'Bulk purchasing from India to Bhutan',
    copy: 'Volume orders are coordinated from specification through to packing designed for freight, so the landed cost is planned rather than discovered.',
  },
  {
    title: 'India to Bhutan commercial cargo',
    copy: 'Road via Phuentsholing or air to Paro, with documentation and the receiving arrangement confirmed before dispatch.',
  },
];

export default function BhutanSourcingSeo() {
  return (
    <>
      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="India → Bhutan · Sourcing"
            title="India to Bhutan factory sourcing, without the guesswork."
            description="Bhutanese retailers, distributors and manufacturers buy from India because the range and the price are there. What is harder is knowing which supplier is real, whether the quote is comparable and what the goods will actually cost once they reach your town."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 0.05}
                className={index === PILLARS.length - 1 ? 'sm:col-span-2' : ''}
              >
                <div className="h-full rounded-2xl border border-brand-navy/10 bg-brand-grey p-6">
                  <h3 className="font-heading text-[15px] font-semibold text-brand-navy">{pillar.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/60">{pillar.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Before you commit"
              title="Bulk buying from India to Bhutan, planned end to end."
              description="A supplier quote is only part of the number. Packing density, volumetric weight, documentation and the inland leg decide the landed cost — so they are planned while procurement is still being negotiated."
            />
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <Link
                  to="/raise-request"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-deep"
                >
                  Submit a sourcing requirement
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/blog/how-bhutanese-businesses-can-source-products-from-indian-factories"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 bg-white px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50"
                >
                  How sourcing works
                </Link>
              </div>
            </Reveal>
          </div>
          <QuestionList items={[BHUTAN_FAQS[4], BHUTAN_FAQS[5], BHUTAN_FAQS[3]]} />
        </div>
      </section>
    </>
  );
}