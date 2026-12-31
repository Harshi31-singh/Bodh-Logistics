
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Info } from "lucide-react"

import { base44 } from "@/api/base44client"
import PageHero from "@/components/site/pagehero"
import DestinationsSection from "@/components/home/destinationsection"
import SectionHeading from "@/components/site/sectionheading"
import Reveal from "@/components/site/reveal"
import CtaSection from "@/components/home/ctasection"
import { DESTINATIONS, IMAGES } from "@/lib/blog/site"

export default function Destinations() {
  const [destinations, setDestinations] = useState(DESTINATIONS)

  useEffect(() => {
    base44.entities.Destination.filter(
      { active: true },
      { sort: "order" }
    )
      .then((page) => {
        const items = page.items ?? page

        if (items && items.length > 0) {
          setDestinations(items)
        }
      })
      .catch(() => {
        // Destination list falls back to the published defaults.
      })
  }, [])

  return (
    <>
      <PageHero
        breadcrumb="Destinations"
        eyebrow="Network"
        title="Destination routes, with their real status."
        description="A route is only useful if it actually runs. Each destination below is labelled as confirmed or proposed, and lists the services currently attached to it."
        image={IMAGES.hero}
      />

      <DestinationsSection destinations={destinations} />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-bodh grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <SectionHeading
            eyebrow="How routes are added"
            title="A route is published when it can be operated."
            description="We do not list a country to look bigger. Destinations move from proposed to confirmed once the transport, documentation and receiving arrangements behind them are in place."
          />

          <div className="space-y-4">
            {[
              {
                title: "Proposed",
                copy: "Under evaluation. Enquiries are welcome and reviewed case by case.",
              },
              {
                title: "Confirmed",
                copy: "Operational. Quotations are issued against this route with the listed services.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="rounded-xl border border-brand-navy/10 bg-brand-grey/60 p-5">
                  <p className="font-heading text-sm font-semibold text-brand-navy">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-ink/60">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="flex items-start gap-3 rounded-xl border border-brand-orange/25 bg-brand-orange/5 p-5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <p className="text-[12.5px] leading-relaxed text-brand-ink/70">
                  A proposed route is not a commitment of service. Feasibility,
                  transit time and pricing are confirmed in writing before any
                  booking is accepted.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <Link
                to="/get-quote"
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-3 font-body text-[13px] font-bold text-white"
              >
                Request a route review
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
