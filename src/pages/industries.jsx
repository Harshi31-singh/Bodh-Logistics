import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
<<<<<<< HEAD
import IndustriesSection from "@/components/home/industriessection";
=======
import IndustriesSection from "@/components/home/industriesection";
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import CtaSection from '@/components/home/CtaSection';
import { IMAGES } from '@/lib/blog/site';

const NOTES = [
  {
    title: 'Retail and wholesale',
    copy: 'Assorted purchases from Indian stores, consolidated at the warehouse before the international leg.',
  },
  {
    title: 'Manufacturing',
    copy: 'Inputs, spares and components sourced through manufacturer discovery and supplier quotations.',
  },
  {
    title: 'Apparel and lifestyle',
    copy: 'Textiles, garments and accessories where size, colour and quantity detail matter at quotation stage.',
  },
  {
    title: 'Industrial and engineering',
    copy: 'Cargo enquiries assessed on weight, dimensions and handling requirements before a mode is offered.',
  },
];

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries We Serve — Sourcing and Cargo from India | Bodh Logistics"
        description="Retail, apparel, electronics, FMCG, manufacturing and industrial equipment — how shopping, sourcing and cargo coordination works for each sector buying from India."
        path="/industries"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
        ]}
      />

      <PageHero
        breadcrumb="Industries"
        eyebrow="Sectors"
        title="Sectors our workflows are structured around."
        description="These categories reflect how our buying, sourcing and freight processes are organised. They are supported sectors, not claims of exclusive expertise or existing client rosters."
        image={IMAGES.sourcing}
      />

      <IndustriesSection />

      <section className="bg-brand-grey py-20 sm:py-24">
        <div className="container-bodh">
          <SectionHeading
            eyebrow="How the service adapts"
            title="The same process, tuned to the cargo."
            description="Category changes what we ask for at intake — not whether the request is tracked, quoted and approved."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {NOTES.map((note, index) => (
              <Reveal key={note.title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-brand-navy/10 bg-white p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-orange">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-heading text-[15px] font-semibold text-brand-navy">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/60">{note.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}