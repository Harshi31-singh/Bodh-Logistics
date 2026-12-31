import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, Warehouse } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Seo from '@/components/site/seo';
import PageHero from '@/components/site/pagehero';
import BhutanShoppingBand from '@/components/shopping/bhutanshoppingband';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import StepsList from '@/components/site/StepsList';
import FaqSection from '@/components/site/faqsection';
import ShoppingRequestForm from '@/components/forms/shoppingrequestform';
import { FAQS, IMAGES } from '@/lib/blog/site';

const STEPS = [
  { title: 'Submit product links', description: 'Share the URL of each product you want, with quantity, size and colour.' },
  { title: 'We review and quote', description: 'Our team checks the seller, availability and pricing, then sends a purchase quotation.' },
  { title: 'You approve', description: 'Nothing is purchased until you approve the quotation you received.' },
  { title: 'Purchase and warehouse', description: 'We buy the items and receive them at our India warehouse for verification.' },
  { title: 'International delivery', description: 'Eligible parcels are consolidated and handed to the international leg.' },
];

const STORE_TYPES = [
  'Fashion and apparel marketplaces',
  'Electronics and accessories stores',
  'Home, kitchen and lifestyle brands',
  'Books, stationery and hobby stores',
  'Beauty and personal care brands',
  'Sports, fitness and outdoor stores',
];

export default function ShopFromIndia() {
  return (
    <>
      <Seo
        title="Shop From India — Buy Online from Indian Stores to Bhutan | Bodh Logistics"
        description="Buy from Amazon India, Flipkart, Myntra, Meesho and Ajio with delivery to our India warehouse, then forward the consolidated order to Bhutan. Written quotation approved before purchase."
        path="/services/shop-from-india"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Shop From India', path: '/services/shop-from-india' },
        ]}
      />

      <PageHero
        breadcrumb="Shop From India"
        eyebrow="Vertical 01 · Personal and business purchases"
        title="Buy from Indian stores. Ship wherever you are."
        description="Send us the product links. We quote before purchasing, receive the parcels at our India warehouse, and coordinate the international delivery — one reference number for the whole journey."
        image={IMAGES.shop}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="How the service works"
            title="A purchase you can see, approve and follow."
            description="Every step is recorded against your reference, so a question about a parcel never needs a search through old emails."
          />
          <div className="mt-12">
            <StepsList steps={STEPS} />
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Where we can buy from"
              title="Marketplaces, brand stores and specialist sellers."
              description="Share any product URL. We confirm whether that seller can be served and delivered to our warehouse before quoting — if not, we tell you at quotation stage rather than leaving you waiting."
            />
            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {STORE_TYPES.map((type, index) => (
                <Reveal key={type} delay={index * 0.04}>
                  <div className="flex items-start gap-2.5 rounded-lg border border-brand-navy/10 bg-white px-3.5 py-3 text-[12.5px] text-brand-ink/70">
                    <PackageCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-royal" />
                    {type}
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <p className="mt-6 rounded-xl border border-brand-orange/25 bg-brand-orange/5 p-4 text-[12.5px] leading-relaxed text-brand-ink/70">
                We are an independent purchasing and logistics service. We are not affiliated with, and
                do not represent, any Indian marketplace or brand.
              </p>
            </Reveal>
          </div>

          <div id="request" className="rounded-[24px] border border-brand-navy/10 bg-white p-6 sm:p-8">
            <p className="label-mono text-brand-royal">Start shopping request</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">
              Submit your product list
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/55">
              Add as many products as you need in one request. Each item is quoted individually.
            </p>
            <div className="mt-6">
              <ShoppingRequestForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-[24px]">
              <Image src={IMAGES.warehouse} alt="Warehouse with organised parcels" className="h-[360px] w-full object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Warehouse and consolidation"
              title="Many parcels. One international shipment."
              description="Parcels received at our India warehouse are recorded against your reference. Where the destination, cargo and mode make it operationally eligible, we consolidate them into a single shipment — and confirm that with you before quoting freight."
            />
            <div className="mt-7 space-y-4">
              {[
                { icon: PackageCheck, title: 'Received and verified', copy: 'Each parcel is logged against your reference when it reaches the warehouse.' },
                { icon: Warehouse, title: 'Consolidation review', copy: 'We check whether your parcels can travel together, based on route and cargo.' },
              ].map(({ icon: Icon, title, copy }) => (
                <Reveal key={title} delay={0.1}>
                  <div className="flex gap-3.5 rounded-xl border border-brand-navy/10 bg-brand-grey/60 p-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-royal" />
                    <div>
                      <p className="font-heading text-sm font-semibold text-brand-navy">{title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-brand-ink/60">{copy}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <Link
                to="/services/international-logistics"
                className="mt-7 inline-flex items-center gap-2 font-body text-sm font-bold text-brand-navy"
              >
                See the logistics service
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Shopping FAQs" title="Before you send your first link." />
          <FaqSection items={[FAQS[0], FAQS[1], FAQS[2], FAQS[5], FAQS[8]]} />
        </div>
      </section>

      <BhutanShoppingBand />
    </>
  );
}