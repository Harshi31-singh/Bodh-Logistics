import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Layers, MapPin, PackageCheck } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import StepsList from '@/components/site/StepsList';
import QuestionList from '@/components/site/questionlist';
import CtaSection from '@/components/home/ctasection';
import { SHOPPING_PLATFORMS, SHOPPING_INTENTS, BHUTAN_LOCATIONS } from '@/lib/blog/bhutan';
import { BLOG_POSTS } from '@/lib/blog';
import { IMAGES } from '@/lib/blog/site';

const STEPS = [
  { title: 'Send the product links', description: 'Any Indian shopping website, with quantity, size and colour for each item.' },
  { title: 'We verify and quote', description: 'Seller, price and delivery to our India warehouse are checked before you see a total.' },
  { title: 'You approve the quotation', description: 'Nothing is purchased until the written quotation is approved.' },
  { title: 'We receive and check', description: 'Parcels arrive at our India warehouse and are checked against your list.' },
  { title: 'Consolidated and forwarded', description: 'Eligible parcels move as one consignment to your town in Bhutan.' },
];

const ESSENTIALS = [
  {
    icon: PackageCheck,
    title: 'No Indian address needed',
    copy: 'The order ships to our India warehouse, so the seller completes a normal domestic delivery and you do not need an Indian address or card.',
  },
  {
    icon: Layers,
    title: 'One consignment, not five parcels',
    copy: 'Purchases from different stores are combined where eligible, which usually lowers the freight share of each item.',
  },
  {
    icon: FileText,
    title: 'Documents confirmed first',
    copy: 'The paperwork depends on the commodity and value, so the list is agreed during quotation rather than discovered at the border.',
  },
  {
    icon: MapPin,
    title: 'Delivery town agreed',
    copy: 'Thimphu, Phuentsholing, Paro, Gelephu, Punakha and Samdrup Jongkhar each have their own inland leg — confirmed per consignment.',
  },
];

export default function ShoppingFromIndiaToBhutan() {
  return (
    <>
      <Seo
        title="Shop from India and Get It Delivered to Bhutan | Bodh Logistics"
        description="Buy from Amazon India, Flipkart, Myntra, Meesho and Ajio and have your order delivered to Bhutan. Send product links, approve a written quotation, and we handle the India warehouse and the move to Bhutan."
        path="/shopping-from-india-to-bhutan"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Shopping from India to Bhutan', path: '/shopping-from-india-to-bhutan' },
        ]}
        jsonLd={[
          {
            '@type': 'Service',
            name: 'Shopping from India to Bhutan',
            serviceType: 'Purchasing assistance and parcel forwarding from India to Bhutan',
            provider: { '@type': 'Organization', name: 'Bodh Logistics' },
            areaServed: BHUTAN_LOCATIONS.map((location) => ({
              '@type': 'City',
              name: location.city,
            })),
            description:
              'Order from Indian shopping websites with delivery to an India warehouse, then forward the consolidated consignment to Bhutan with documentation confirmed before dispatch.',
          },
          {
            '@type': 'FAQPage',
            mainEntity: SHOPPING_INTENTS.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ]}
      />

      <PageHero
        breadcrumb="Shopping from India to Bhutan"
        eyebrow="India → Bhutan · Shopping"
        title="Shop from India and get it delivered to Bhutan."
        description="Send the product links from any Indian shopping website. We quote before buying, receive the parcels at our India warehouse, and move the consignment to your town in Bhutan — one reference for the whole journey."
        image={IMAGES.shop}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="How it works"
            title="A purchase you approve before it happens."
            description="Most Indian sellers ship only inside India, and per-parcel international courier rates can cost more than the item. Ordering to an India warehouse and forwarding one consolidated consignment solves both problems."
          />
          <div className="mt-12">
            <StepsList steps={STEPS} />
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Four things that decide the outcome"
            title="What makes cross-border shopping work."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {ESSENTIALS.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-brand-navy/10 bg-white p-6">
                  <Icon className="h-5 w-5 text-brand-royal" />
                  <h3 className="mt-4 font-heading text-[15px] font-semibold text-brand-navy">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/60">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Platform guides"
            title="Ordering from India's popular shopping platforms."
            description="Amazon India, Flipkart, Myntra, Meesho and Ajio all deliver inside India. Below is how each one is handled for a Bhutan-bound consignment."
          />

          <div className="mt-12 space-y-4">
            {SHOPPING_PLATFORMS.map((platform, index) => (
              <Reveal key={platform.id} delay={index * 0.04}>
                <article
                  id={platform.id}
                  className="scroll-mt-28 rounded-2xl border border-brand-navy/10 bg-brand-grey p-6 sm:p-8"
                >
                  <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-brand-navy sm:text-2xl">
                        {platform.name}
                      </h2>
                      <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/60">{platform.tagline}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {platform.popular.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-brand-navy/10 bg-white px-2 py-1 font-body text-[11px] font-medium text-brand-navy/70"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="label-mono text-brand-royal">How it is handled</p>
                      <ol className="mt-3 space-y-2">
                        {platform.steps.map((step, stepIndex) => (
                          <li key={step} className="flex items-start gap-3 text-[13px] leading-relaxed text-brand-ink/70">
                            <span className="mt-0.5 font-mono text-[11px] text-brand-orange">
                              {String(stepIndex + 1).padStart(2, '0')}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-3xl text-[12px] leading-relaxed text-brand-ink/50">
              Bodh Logistics is an independent purchasing and logistics service. We are not affiliated
              with, endorsed by or an official partner of any marketplace named on this page. Delivery is
              confirmed per consignment in writing and is not guaranteed before that confirmation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Your questions, answered"
              title="Shopping from India to Bhutan, explained."
              description="Buying online from India while living in Bhutan raises the same handful of questions. These are the ones our team answers most often."
            />
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <Link
                  to="/india-to-bhutan-delivery"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-royal"
                >
                  Delivery coverage in Bhutan
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/services/shop-from-india"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/50"
                >
                  Shop from India service
                </Link>
              </div>
            </Reveal>
          </div>
          <QuestionList items={SHOPPING_INTENTS} />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-bodh">
          <SectionHeading eyebrow="Read next" title="Guides for shopping, sourcing and shipping from India." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-brand-grey p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_26px_60px_-40px_rgba(16,43,78,0.4)]"
                >
                  <p className="label-mono text-brand-royal">{post.category}</p>
                  <h3 className="mt-3 font-heading text-[15px] font-semibold leading-snug text-brand-navy">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-brand-ink/60">
                    {post.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-body text-[12.5px] font-bold text-brand-royal">
                    Read the guide
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}