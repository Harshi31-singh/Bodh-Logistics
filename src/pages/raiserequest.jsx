import { ClipboardCheck, MessagesSquare, PackageSearch } from 'lucide-react';
import Seo from '@/components/site/seo';
import PageHero from '@/components/site/pagehero';
import Reveal from '@/components/site/reveal';
import RequirementSection from '@/components/home/requirementsection';

const STEPS = [
  {
    icon: MessagesSquare,
    title: 'You describe the requirement',
    copy: 'Any service — including ones not listed on this website. Origin, destination and what needs to move.',
  },
  {
    icon: PackageSearch,
    title: 'We review feasibility',
    copy: 'Our team checks the route, the cargo and the documentation, then confirms what is actually possible.',
  },
  {
    icon: ClipboardCheck,
    title: 'You receive a documented response',
    copy: 'A reference number, a written scope and — where applicable — a quotation to approve.',
  },
];

export default function RaiseRequest() {
  return (
    <>
      <Seo
        title="Raise a Request — Customised Sourcing & Shipping | Bodh Logistics"
        description="Tell us what you need: buy Indian products, source from Indian factories, ship internationally or request a customised logistics solution. Call, WhatsApp or submit a request."
        path="/raise-request"
      />

      <PageHero
        breadcrumb="Raise a Request"
        eyebrow="Customer connection"
        title="Raise a request. Tell us what you need."
        description="Shopping, sourcing, freight, cross-border cargo or something we have not listed — every enquiry is logged with a reference and reviewed by our team."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-bodh grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, copy }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <div className="h-full rounded-2xl border border-brand-navy/10 bg-brand-grey/60 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand-deep">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-4 font-heading text-[14px] font-semibold text-brand-navy">{title}</p>
                <p className="mt-1.5 font-body text-[12.5px] leading-relaxed text-brand-ink/70">{copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <RequirementSection />
    </>
  );
}