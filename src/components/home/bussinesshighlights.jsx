import useSiteSettings from '@/hooks/usesitesetting';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';

export default function BusinessHighlights() {
  const settings = useSiteSettings();

  if (!settings.highlightsEnabled || settings.highlights.length === 0) return null;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-bodh">
        <SectionHeading
          eyebrow="Business highlights"
          title="Verified figures, published deliberately."
          description="These numbers are entered by the Bodh Logistics team once confirmed — nothing on this page is estimated."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-brand-navy/10 bg-brand-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {settings.highlights.map((highlight, index) => (
            <Reveal key={`${highlight.label}-${index}`} delay={index * 0.06}>
              <div className="h-full bg-white p-7">
                <p className="font-display text-4xl font-semibold leading-none text-brand-navy">
                  {highlight.value}
                </p>
                <p className="mt-3 font-body text-[12.5px] uppercase tracking-[0.16em] text-brand-ink/50">
                  {highlight.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}