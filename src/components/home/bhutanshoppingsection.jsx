import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import QuestionList from '@/components/site/questionlist';
import { SHOPPING_INTENTS } from '@/lib/blog/bhutan';

const POINTS = [
  'Send product links from any Indian shopping website',
  'We confirm the seller, the price and delivery to our India warehouse',
  'Nothing is purchased until you approve the written quotation',
  'Parcels are checked in India, consolidated, then moved to Bhutan',
];

export default function BhutanShoppingSection() {
  return (
    <section id="shopping-from-india-to-bhutan" className="bg-white py-20 sm:py-28">
      <div className="container-bodh">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="India → Bhutan · Shopping"
              title="Shopping from India to Bhutan made easy."
              description="Buy from the Indian websites you already know and have the order delivered to Bhutan — without an Indian address, an Indian card or a different courier for every parcel."
            />

            <div className="mt-9 space-y-3">
              {POINTS.map((point, index) => (
                <Reveal key={point} delay={index * 0.05}>
                  <p className="flex items-start gap-3 text-[13.5px] leading-relaxed text-brand-ink/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-royal" />
                    {point}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25}>
              <div className="mt-9 flex flex-wrap gap-2.5">
                <Link
                  to="/shopping-from-india-to-bhutan"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-deep"
                >
                  How shopping to Bhutan works
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/raise-request"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50"
                >
                  Start a shopping request
                </Link>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="label-mono mb-5 text-brand-royal">The questions Bhutanese buyers ask</p>
            </Reveal>
            <QuestionList items={SHOPPING_INTENTS} />
            <Reveal delay={0.15}>
              <Link
                to="/faqs"
                className="mt-6 inline-flex items-center gap-1.5 font-body text-[13px] font-bold text-brand-navy"
              >
                All shopping and shipping FAQs
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}