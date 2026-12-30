
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Container,
  DoorOpen,
  FileCheck2,
  FileText,
  Globe2,
  Plane,
  Route as RouteIcon,
  Ship,
  Sliders,
  Truck,
  Warehouse,
} from 'lucide-react';

import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import StepsList from '@/components/site/StepsList';
import FaqSection from '@/components/site/FaqSection';

import FreightEnquiryForm from '@/components/forms/frieghtenquiryform';
import TrackingBox from '@/components/site/TrackingBox';
import TransportModes from '@/components/home/transportmode';

import { Image } from '@/components/ui/image';
import { FAQS, IMAGES } from '@/lib/blog/site';

const SERVICES = [
  {
    icon: Globe2,
    title: 'International Freight Forwarding',
    copy: 'One point of coordination for the whole movement — booking, documentation and handover between carriers.',
  },
  {
    icon: Plane,
    title: 'Air Freight Services',
    copy: 'Time-critical consignments priced on chargeable weight, with the gateway confirmed per route.',
  },
  {
    icon: Ship,
    title: 'Sea Freight Services',
    copy: 'FCL and LCL options for volume cargo, quoted against the actual port pair and sailing schedule.',
  },
  {
    icon: Truck,
    title: 'Road Freight Services',
    copy: 'Cross-border road movement on land corridors, plus regional collection within India.',
  },
  {
    icon: Container,
    title: 'International Cargo Transportation',
    copy: 'General and commercial cargo moved as one planned consignment rather than disconnected bookings.',
  },
  {
    icon: FileCheck2,
    title: 'Import & Export Logistics',
    copy: 'Export documentation from India coordinated with what the importer must provide at destination.',
  },
  {
    icon: RouteIcon,
    title: 'Cross-Border Shipping',
    copy: 'Nepal, Bhutan and Bangladesh corridors, including reverse movement from Bhutan into India.',
  },
  {
    icon: DoorOpen,
    title: 'Door-to-Door Shipping',
    copy: 'Where receiving coverage allows, pickup and delivery are included in a single quoted scope.',
  },
  {
    icon: Boxes,
    title: 'Commercial & Bulk Cargo',
    copy: 'Palletised and bulk consignments planned around handling, securing and consolidation.',
  },
  {
    icon: Sliders,
    title: 'Customised Shipping Solutions',
    copy: 'Requirements that do not fit a standard service are scoped individually and quoted in writing.',
  },
];

const STEPS = [
  {
    title: 'Freight enquiry',
    description: 'Pickup location, destination, cargo dimensions and preferred mode.',
  },
  {
    title: 'Route feasibility',
    description: 'We confirm whether the route and cargo can be served, and how.',
  },
  {
    title: 'Transport options',
    description: 'You receive the modes and options available for that specific movement.',
  },
  {
    title: 'Booking confirmation',
    description: 'On approval, the booking is confirmed and a shipment reference is issued.',
  },
  {
    title: 'Tracking and delivery',
    description: 'Milestones are recorded as the cargo moves to the destination.',
  },
];

export default function InternationalLogistics() {
  return (
    <>
      <Seo
        title="International Logistics & Freight Forwarding from India | Bodh Logistics"
        description="International shipping from India by air, sea and road. Freight forwarding, cross-border shipping, cargo handling and door-to-door options quoted against your route."
        path="/services/international-logistics"
      />

      <PageHero
        breadcrumb="International Logistics"
        eyebrow="Vertical 03 · Freight from India"
        title="Cargo already in India? Move it with visibility."
        description="Send the route and the cargo details. We review feasibility, present the transport options that genuinely apply, and coordinate the movement with recorded milestones from pickup to delivery."
        image={IMAGES.freight}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="Logistics services"
            title="Everything between the factory gate and the destination door."
            description="Each service below is delivered as part of a quoted scope — not as an open-ended promise. What is included, and what is not, is written into your quotation."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title} delay={Math.min(index * 0.04, 0.24)}>
                <div className="group h-full rounded-2xl border border-brand-navy/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/40">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand-deep transition-colors group-hover:bg-brand-orange group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>

                  <h3 className="mt-4 font-heading text-[14.5px] font-semibold text-brand-navy">
                    {title}
                  </h3>

                  <p className="mt-1.5 font-body text-[12.5px] leading-relaxed text-brand-ink/70">
                    {copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TransportModes tone="grey" />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              <Image
                src={IMAGES.warehouse}
                alt="Warehouse receiving area where cargo is checked and prepared for dispatch"
                className="col-span-2 h-52 w-full rounded-2xl object-cover"
              />

              <Image
                src={IMAGES.shop}
                alt="Parcels purchased from Indian stores being consolidated before shipping"
                className="h-40 w-full rounded-2xl object-cover"
              />

              <Image
                src={IMAGES.sourcing}
                alt="Indian factory floor where products are manufactured for export"
                className="h-40 w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Routes and coverage"
              title="We publish a route only when it can be operated."
              description="Destinations are listed with their real status. Confirmed routes are quoted directly; proposed routes are reviewed case by case before we commit to anything."
            />

            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link
                to="/countries"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white hover:bg-brand-deep"
              >
                Countries we serve
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                to="/shipping-from-bhutan-to-india"
                className="inline-flex items-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy hover:border-brand-orange/50"
              >
                Bhutan to India shipping
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="How a shipment is handled"
            title="From enquiry to delivery, with the record kept."
            description="Documentation requirements are confirmed per destination and cargo during quotation — never assumed at dispatch."
          />

          <StepsList steps={STEPS} />
        </div>
      </section>

      <section id="request" className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Freight enquiry"
              title="Request a logistics quote."
              description="Package count, weight and dimensions decide which modes are viable. If an exact figure is not yet known, give the closest estimate and mark it as approximate."
            />

            <div className="mt-8 space-y-3">
              {[
                {
                  icon: Truck,
                  text: 'Pickup coordination within India',
                },
                {
                  icon: Warehouse,
                  text: 'Warehouse receiving and consolidation review',
                },
                {
                  icon: FileText,
                  text: 'Documentation requirements confirmed per route',
                },
              ].map(({ icon: Icon, text }, index) => (
                <Reveal key={text} delay={index * 0.06}>
                  <p className="flex items-center gap-3 rounded-lg border border-brand-navy/10 bg-brand-grey/60 px-4 py-3 text-[13px] text-brand-ink/70">
                    <Icon className="h-4 w-4 shrink-0 text-brand-royal" />
                    {text}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 rounded-2xl border border-brand-navy/10 bg-brand-navy p-6">
                <p className="font-heading text-sm font-semibold text-white">
                  Already have a shipment reference?
                </p>

                <TrackingBox variant="dark" className="mt-4" />

                <Link
                  to="/track-shipment"
                  className="mt-4 inline-flex items-center gap-1.5 font-body text-xs font-bold text-brand-orange"
                >
                  Open tracking page
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="rounded-[24px] border border-brand-navy/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(244,119,33,0.55)] sm:p-8">
            <p className="label-mono text-brand-royal">
              Request logistics quote
            </p>

            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">
              Cargo and route details
            </h3>

            <div className="mt-6">
              <FreightEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Logistics FAQs"
            title="Freight questions, answered."
          />

          <FaqSection items={[FAQS[5], FAQS[6], FAQS[7], FAQS[9]]} />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-bodh">
          <Reveal>
            <div className="flex flex-col items-start gap-5 rounded-[24px] bg-brand-navy px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="label-mono text-brand-orange">
                  Something not listed?
                </p>

                <h2 className="mt-3 max-w-xl text-balance font-heading text-2xl font-semibold text-white sm:text-3xl">
                  Customised shipping solutions, scoped around your requirement.
                </h2>
              </div>

              <Link
                to="/raise-request?service=International+Shipping"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 font-body text-sm font-bold text-white transition-colors hover:bg-brand-deep"
              >
                Raise a request
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
