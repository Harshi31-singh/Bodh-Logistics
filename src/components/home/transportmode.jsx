import { Plane, Ship, Truck, Package, Info } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
<<<<<<< HEAD
import { MODE_NOTE, TRANSPORT_MODES } from '@/lib/transport';
=======
import { MODE_NOTE, TRANSPORT_MODES } from '@/lib/blog/transport';
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae

const ICONS = { plane: Plane, ship: Ship, truck: Truck, package: Package };

export default function TransportModes({ tone = 'light' }) {
  const isLight = tone === 'light';

  return (
    <section
      id="transport-modes"
      className={`py-20 sm:py-24 ${isLight ? 'bg-white' : 'bg-brand-grey'}`}
    >
      <div className="container-bodh">
        <SectionHeading
          eyebrow="Modes of transportation"
          title="Air, sea and road — chosen for the cargo, not the brochure."
          description="Every shipment is quoted against the mode that actually fits it. Below is what each option is suited to, so you can tell us what matters most: speed, cost or capacity."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {TRANSPORT_MODES.map((mode, index) => {
            const Icon = ICONS[mode.icon] || Package;
            return (
              <Reveal key={mode.id} delay={Math.min(index * 0.06, 0.24)}>
                <div
                  id={mode.id}
                  className="group h-full scroll-mt-28 rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-300 hover:border-brand-orange/40 hover:shadow-[0_24px_50px_-38px_rgba(244,119,33,0.7)]"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-deep transition-colors group-hover:bg-brand-orange group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-brand-navy">{mode.name}</h3>
                      <p className="mt-0.5 font-body text-[12px] font-medium text-brand-royal">
                        {mode.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 font-body text-[13px] leading-relaxed text-brand-ink/75">
                    {mode.description}
                  </p>

                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {mode.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 font-body text-[12px] text-brand-ink/70">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-brand-orange/25 bg-brand-light/70 p-4 font-body text-[12px] leading-relaxed text-brand-ink/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
          {MODE_NOTE}
        </p>
      </div>
    </section>
  );
}