import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck, Target } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import CtaSection from '@/components/home/CtaSection';
import { IMAGES } from '@/lib/blog/site';

const PRINCIPLES = [
  {
    title: 'Quote before action',
    copy: 'No purchase, procurement or booking happens before you have received and approved a documented quotation.',
  },
  {
    title: 'One reference per request',
    copy: 'Shopping, sourcing and freight requests each carry a reference that stays with the work from intake to delivery.',
  },
  {
    title: 'Recorded, not remembered',
    copy: 'Statuses and tracking milestones are recorded in the platform so answers do not depend on a person being available.',
  },
  {
    title: 'Only what we can deliver',
    copy: 'We publish services and destinations we can actually support today, and label anything still under evaluation.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Bodh Logistics — Shopping, Sourcing and Shipping from India"
        description="Bodh Logistics coordinates purchases from Indian websites, factory sourcing for business volumes and cross-border cargo movement — with written quotations and recorded milestones."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <PageHero
        breadcrumb="About Us"
        eyebrow="About Bodh Logistics"
        title="A single corridor between Indian supply and global demand."
        description="Bodh Logistics exists to make buying from India, sourcing from Indian manufacturers and shipping out of India feel like one process instead of three."
        image={IMAGES.warehouse}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="What we do"
              title="Three verticals, built to connect."
              description="International buyers tell us the same thing repeatedly: the buying is not the hard part — coordinating the purchase, the supplier and the shipping is. Bodh is structured around that coordination."
            />
            <div className="mt-8 space-y-5 text-[14.5px] leading-relaxed text-brand-ink/70">
              <p>
                A customer can start with a single product link from an Indian store, or with a
                specification for 500 units from a manufacturer. Either way the request enters the same
                system: it gets a reference, a status, a quotation and a record of what happened next.
              </p>
              <p>
                When goods arrive at our India warehouse, they can be consolidated into an international
                shipment without re-entering details, because the purchase and the freight belong to the
                same account.
              </p>
              <p>
                We are deliberately careful about what we claim. Statistics, certifications, office
                locations and route coverage are published only once they are verified — which is why some
                sections of this site stay quiet until the business confirms them.
              </p>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-brand-navy/10 bg-brand-grey p-7">
              <p className="label-mono text-brand-royal">Vision</p>
              <p className="mt-3 font-heading text-lg font-semibold leading-snug text-brand-navy">
                Make India an accessible supply base for any buyer, anywhere.
              </p>
              <div className="mt-7 border-t border-brand-navy/10 pt-6">
                <p className="label-mono text-brand-royal">Mission</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-brand-ink/65">
                  Operate a transparent purchase, sourcing and freight service where every stage is quoted,
                  approved and traceable through one account.
                </p>
              </div>
              <div className="mt-7 flex gap-3 border-t border-brand-navy/10 pt-6">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <p className="text-[12.5px] leading-relaxed text-brand-ink/60">
                  The platform is designed to grow: new destinations, new service modes and new operational
                  roles are configured in the admin system, not rebuilt.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="How we operate"
            title="Four commitments that shape the service."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-brand-navy/10 bg-white p-6">
                  <ShieldCheck className="h-5 w-5 text-brand-royal" />
                  <h3 className="mt-5 font-heading text-[15px] font-semibold text-brand-navy">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/60">{principle.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-navy/10 bg-white p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Compass className="h-5 w-5 text-brand-orange" />
                <p className="text-[13.5px] text-brand-ink/70">
                  Company registration, office addresses and verified figures are added to this page once
                  confirmed by the business.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 font-body text-[12.5px] font-bold text-white"
              >
                Contact the team
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}