import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import { SHOPPING_PLATFORMS } from '@/lib/blog/bhutan';

export default function BhutanPlatformsSection() {
  return (
    <section id="indian-shopping-platforms" className="bg-brand-grey py-20 sm:py-28">
      <div className="container-bodh">
        <SectionHeading
          eyebrow="Where Bhutanese customers shop"
          title="Shop from India's popular online shopping platforms."
          description="Amazon India, Flipkart, Myntra, Meesho and Ajio all ship inside India. We receive your orders at our India warehouse and forward the consignment to Bhutan, so the seller only ever completes a domestic delivery."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SHOPPING_PLATFORMS.map((platform, index) => (
            <Reveal key={platform.id} delay={index * 0.06}>
              <div className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_60px_-40px_rgba(16,43,78,0.45)]">
                <h3 className="font-heading text-[17px] font-semibold text-brand-navy">{platform.name}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-ink/55">{platform.tagline}</p>
                <ul className="mt-4 flex-1 space-y-1.5">
                  {platform.popular.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12.5px] text-brand-ink/70">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/shopping-from-india-to-bhutan#${platform.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-body text-[12.5px] font-bold text-brand-royal"
                >
                  Ordering guide
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-brand-navy/20 bg-white/60 p-6">
              <div>
                <h3 className="font-heading text-[17px] font-semibold text-brand-navy">
                  Another Indian store?
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-ink/60">
                  Brand stores, specialist sellers and small boutiques are quoted the same way — send the
                  product link and we confirm whether that seller can be served.
                </p>
              </div>
              <Link
                to="/raise-request"
                className="mt-5 inline-flex items-center gap-1.5 font-body text-[12.5px] font-bold text-brand-royal"
              >
                Send a product link
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-3xl text-[12px] leading-relaxed text-brand-ink/50">
            Bodh Logistics is an independent purchasing and logistics service. We are not affiliated
            with, endorsed by or an official partner of any marketplace named above, and delivery is
            confirmed in writing per consignment rather than guaranteed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}