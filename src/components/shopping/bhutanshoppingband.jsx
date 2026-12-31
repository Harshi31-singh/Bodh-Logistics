import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import { SHOPPING_PLATFORMS } from '@/lib/blog/bhutan';

export default function BhutanShoppingBand() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-bodh grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="India → Bhutan"
            title="Shopping from India to Bhutan made easy."
            description="If you are buying from Bhutan, the order ships to our India warehouse rather than to an international address. We receive it, check it against your list, consolidate eligible parcels and move the consignment to your town in Bhutan."
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Link
                to="/shopping-from-india-to-bhutan"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-deep"
              >
                Shopping to Bhutan guide
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/india-to-bhutan-delivery"
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50"
              >
                Bhutan delivery coverage
              </Link>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="label-mono mb-5 text-brand-royal">Platforms we buy from</p>
          </Reveal>
          <div className="flex flex-wrap gap-2">
            {SHOPPING_PLATFORMS.map((platform) => (
              <Link
                key={platform.id}
                to={`/shopping-from-india-to-bhutan#${platform.id}`}
                className="rounded-full border border-brand-navy/12 bg-brand-grey px-4 py-2 font-body text-[12.5px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50 hover:bg-white"
              >
                {platform.name}
              </Link>
            ))}
          </div>
          <Reveal delay={0.15}>
            <p className="mt-6 text-[12.5px] leading-relaxed text-brand-ink/55">
              These are independent marketplaces and brand stores. Bodh Logistics is not affiliated with
              them; the order is placed on your behalf after you approve a written quotation, and delivery
              is confirmed per consignment.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}