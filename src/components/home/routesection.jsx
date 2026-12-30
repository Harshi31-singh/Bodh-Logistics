import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/site/SectionHeading';
import Reveal from '@/components/site/Reveal';
import { SHIPPING_ROUTES, routePath } from '@/lib/blog/routes';
import { flagUrl } from '@/lib/blog/countries';

function RouteCard({ route }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/40 hover:shadow-[0_20px_44px_-32px_rgba(244,119,33,0.65)]">
      <div className="flex items-center gap-2">
        <img
          src={flagUrl(route.fromCode, 40)}
          alt=""
          loading="lazy"
          width={22}
          height={16}
          className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-brand-navy/10"
        />

        <span className="truncate font-body text-[12px] font-medium text-brand-navy">
          {route.from}
        </span>

        <ArrowLeftRight className="h-3 w-3 shrink-0 text-brand-orange" />

        <img
          src={flagUrl(route.toCode, 40)}
          alt=""
          loading="lazy"
          width={22}
          height={16}
          className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-brand-navy/10"
        />

        <span className="truncate font-body text-[12px] font-medium text-brand-navy">
          {route.to}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {route.modes.map((mode) => (
          <span
            key={mode}
            className="rounded-md bg-brand-light px-2 py-0.5 font-body text-[10.5px] font-semibold text-brand-deep"
          >
            {mode}
          </span>
        ))}
      </div>

      <Link
        to={routePath(route)}
        className="mt-auto inline-flex items-center gap-1 pt-3 font-body text-[11.5px] font-bold text-brand-royal hover:text-brand-deep"
      >
        Route details
        <ArrowUpRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

export default function RoutesSection() {
  const forward = SHIPPING_ROUTES.filter((route) => !route.reverse);
  const reverse = SHIPPING_ROUTES.find((route) => route.reverse);

  return (
    <section id="routes" className="bg-brand-grey py-20 sm:py-24">
      <div className="container-bodh">
        <SectionHeading
          eyebrow="International shipping routes"
          title="International Shipping Routes"
          description="The corridors we quote most often. Each is reviewed against your cargo, the destination gateway and the documentation the commodity requires — availability is confirmed in writing before a booking is made."
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {forward.map((route, index) => (
            <Reveal
              key={`${route.from}-${route.to}`}
              delay={Math.min(index * 0.03, 0.25)}
            >
              <RouteCard route={route} />
            </Reveal>
          ))}
        </div>

        {reverse ? (
          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-[24px] border border-brand-orange/30 bg-white">
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div>
                  <p className="label-mono text-brand-orange">
                    Reverse corridor
                  </p>

                  <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">
                    Bhutan to India Shipping &amp; Cargo
                  </h3>

                  <p className="mt-3 max-w-xl font-body text-[13.5px] leading-relaxed text-brand-ink/75">
                    We are not limited to India-origin shipments. Customers can raise requests to move
                    products and goods from Bhutan into India — cross-border cargo, product
                    transportation and customised Bhutan to India solutions, planned around the
                    commodity and the destination state.
                  </p>

                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {[
                      'Bhutan to India shipping',
                      'Bhutan to India cargo',
                      'Product transportation',
                      'Customised cross-border solutions',
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-body text-[12.5px] text-brand-ink/70"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Link
                    to="/shipping-from-bhutan-to-india"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white hover:bg-brand-deep"
                  >
                    Bhutan to India shipping
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    to="/shipping-from-india-to-bhutan"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy/15 px-5 py-3 font-body text-[13px] font-semibold text-brand-navy hover:border-brand-orange/50"
                  >
                    India to Bhutan shipping
                  </Link>

                  <p className="text-center font-body text-[11px] text-brand-ink/55">
                    Both directions supported. Other origin–destination pairs accepted on request.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}