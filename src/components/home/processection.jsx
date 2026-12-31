import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS } from '@/lib/blog/site';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';

export default function ProcessSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-60" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-brand-royal/30 blur-[130px]" />

      <div className="container-bodh relative">
        <SectionHeading
          eyebrow="How it works"
          tone="light"
          title="From your requirement to delivery, in seven recorded steps."
          description="Every stage has an owner and a status you can see. Nothing moves forward without your approval where it matters."
        />

        <div className="relative mt-16">
          <div className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-white/12 lg:left-0 lg:top-[22px] lg:h-px lg:w-full lg:bg-white/12 lg:block" />
          <motion.div
            initial={reduce ? { scaleX: 0 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="absolute left-0 top-[22px] hidden h-px w-full bg-gradient-to-r from-brand-orange to-brand-orange/0 lg:block"
          />

          <div className="grid gap-8 lg:grid-cols-7 lg:gap-4">
            {PROCESS.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08} className="relative flex gap-4 lg:block">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-brand-navy font-heading text-xs font-semibold text-brand-orange lg:h-11 lg:w-11">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="lg:mt-6 lg:pr-3">
                  <h3 className="font-heading text-[15px] font-semibold leading-snug text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/50">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}