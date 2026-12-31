
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Factory, Ship, ShoppingBag } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import ShoppingRequestForm from '@/components/forms/shoppingrequestform';
import SourcingRequestForm from '@/components/forms/sourcerequestform';
import FreightEnquiryForm from '@/components/forms/frieghtenquiryform';
import { SERVICES } from '@/lib/blog/site';

const ICONS = {
  'shop-from-india': ShoppingBag,
  'factory-sourcing': Factory,
  'international-logistics': Ship,
};

export default function GetQuote() {
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('service') || 'shop-from-india';
  const [active, setActive] = useState(initial);

  const form = {
    'shop-from-india': <ShoppingRequestForm />,
    'factory-sourcing': <SourcingRequestForm />,
    'international-logistics': <FreightEnquiryForm />,
  }[active];

  return (
    <>
      <Seo
        title="Get a Quote — Shop, Source or Ship from India | Bodh Logistics"
        description="Request a written quotation for shopping from Indian websites, factory sourcing or international freight to Bhutan and beyond. Nothing is purchased or booked until you approve."
        path="/get-quote"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Get a Quote', path: '/get-quote' },
        ]}
      />

      <PageHero
        breadcrumb="Get a Quote"
        eyebrow="Request a quotation"
        title="Tell us what you need. We quote before anything moves."
        description="Choose the service that fits your requirement. Every submission gets a reference number and a documented response from our team."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-bodh">
          <div className="grid gap-3 sm:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = ICONS[service.slug];
              const selected = active === service.slug;

              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setActive(service.slug)}
                  className={`group flex items-start gap-3 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    selected
                      ? 'border-brand-navy bg-brand-navy text-white shadow-[0_24px_50px_-30px_rgba(16,43,78,0.6)]'
                      : 'border-brand-navy/10 bg-white hover:-translate-y-0.5 hover:border-brand-navy/25'
                  }`}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  {Icon && (
                    <Icon
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        selected ? 'text-brand-orange' : 'text-brand-royal'
                      }`}
                    />
                  )}

                  <span>
                    <span
                      className={`block font-heading text-[14.5px] font-semibold ${
                        selected ? 'text-white' : 'text-brand-navy'
                      }`}
                    >
                      {service.name}
                    </span>
                    <span
                      className={`mt-1 block text-[12px] leading-snug ${
                        selected ? 'text-white/55' : 'text-brand-ink/50'
                      }`}
                    >
                      {service.eyebrow}
                    </span>
                  </span>

                  <ArrowRight
                    className={`ml-auto mt-1 h-4 w-4 shrink-0 transition-transform ${
                      selected
                        ? 'text-brand-orange'
                        : 'text-brand-navy/20 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
            <div className="rounded-[24px] border border-brand-navy/10 bg-white p-6 shadow-[0_30px_70px_-55px_rgba(16,43,78,0.5)] sm:p-8">
              <SectionHeading
                eyebrow={SERVICES.find((service) => service.slug === active)?.name}
                title="Requirement details"
              />

              <div className="mt-7">
                {form || (
                  <p className="text-sm text-brand-ink/60">
                    Please select a service to continue.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: '1. Submit',
                  copy: 'The form creates a reference and routes it to the right operations team.',
                },
                {
                  title: '2. Review',
                  copy: 'We check feasibility — seller, manufacturer or route — before pricing.',
                },
                {
                  title: '3. Quotation',
                  copy: 'You receive a documented quote you can approve or decline in your account.',
                },
                {
                  title: '4. Delivery',
                  copy: 'Approved work is executed and tracked against the same reference.',
                },
              ].map((step, index) => (
                <Reveal key={step.title} delay={index * 0.06}>
                  <div className="rounded-xl border border-brand-navy/10 bg-brand-grey/60 p-5">
                    <p className="font-heading text-[13px] font-semibold text-brand-navy">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-brand-ink/60">
                      {step.copy}
                    </p>
                  </div>
                </Reveal>
              ))}

              <Reveal delay={0.3}>
                <p className="rounded-xl border border-brand-orange/25 bg-brand-orange/5 p-4 text-[12px] leading-relaxed text-brand-ink/70">
                  Need to track something already booked?{' '}
                  <Link
                    to="/track-shipment"
                    className="font-semibold text-brand-royal underline-offset-2 hover:underline"
                  >
                    Open shipment tracking
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
