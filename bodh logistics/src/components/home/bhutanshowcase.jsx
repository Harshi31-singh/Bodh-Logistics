import { useState } from 'react';
import Reveal from '@/components/site/reveal';

const BRANDS_ROW_1 = [
  { name: 'Amazon India', url: 'https://www.amazon.in', domain: 'amazon.in', color: '#FF9900', tint: '#FFF3E0' },
  { name: 'Flipkart', url: 'https://www.flipkart.com', domain: 'flipkart.com', color: '#2874F0', tint: '#E7F0FE' },
  { name: 'Myntra', url: 'https://www.myntra.com', domain: 'myntra.com', color: '#E92077', tint: '#FFE7EE' },
  { name: 'Ajio', url: 'https://www.ajio.com', domain: 'ajio.com', color: '#111111', tint: '#EFEFEF' },
  { name: 'Nykaa', url: 'https://www.nykaa.com', domain: 'nykaa.com', color: '#FC2779', tint: '#FFE3F1' },
  { name: 'Meesho', url: 'https://www.meesho.com', domain: 'meesho.com', color: '#F43397', tint: '#FFE0F2' },
  { name: 'Tata CLiQ', url: 'https://www.tatacliq.com', domain: 'tatacliq.com', color: '#1F2A4D', tint: '#E6EAF2' },
  { name: 'Croma', url: 'https://www.croma.com', domain: 'croma.com', color: '#1373B3', tint: '#E3F0FA' },
];

const BRANDS_ROW_2 = [
  { name: 'Reliance Digital', url: 'https://www.reliancedigital.in', domain: 'reliancedigital.in', color: '#003DA5', tint: '#E6EDFB' },
  { name: 'FirstCry', url: 'https://www.firstcry.com', domain: 'firstcry.com', color: '#FF5722', tint: '#FFE6DD' },
  { name: 'Fabindia', url: 'https://www.fabindia.com', domain: 'fabindia.com', color: '#6E4326', tint: '#F0E6DA' },
  { name: 'boAt', url: 'https://www.boat-lifestyle.com', domain: 'boat-lifestyle.com', color: '#E63329', tint: '#FFE3E0' },
  { name: 'Noise', url: 'https://www.gonoise.com', domain: 'gonoise.com', color: '#F2B701', tint: '#FFF6CF' },
  { name: 'Mamaearth', url: 'https://www.mamaearth.in', domain: 'mamaearth.in', color: '#5BA53A', tint: '#EBF4D9' },
  { name: 'Bewakoof', url: 'https://www.bewakoof.com', domain: 'bewakoof.com', color: '#F2B701', tint: '#FFF6CF' },
  { name: 'The Souled Store', url: 'https://www.thesouledstore.com', domain: 'thesouledstore.com', color: '#E7A21B', tint: '#FBF1DA' },
];

function BrandCard({ brand }) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href={brand.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`Visit ${brand.name}`}
      className="group relative flex h-[116px] w-[196px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-2xl border border-brand-navy/[0.08] bg-white px-4 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.05] hover:border-brand-navy/10"
    >
      <span
        className="pointer-events-none absolute -inset-1.5 -z-10 rounded-[22px] opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-30"
        style={{ background: brand.color }}
      />
      <span
        className="pointer-events-none absolute inset-x-4 top-0 h-[3px] rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: brand.color }}
      />
      <span
        className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl ring-1 ring-black/[0.04]"
        style={{ background: brand.tint }}
      >
        {failed ? (
          <span className="font-heading text-lg font-bold leading-none" style={{ color: brand.color }}>
            {brand.name.charAt(0)}
          </span>
        ) : (
          <img
            src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=128`}
            alt=""
            loading="lazy"
            className="h-7 w-7 object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      <span className="font-heading text-[13px] font-semibold leading-tight" style={{ color: brand.color }}>
        {brand.name}
      </span>
    </a>
  );
}

function BrandMarquee({ brands, reverse, duration }) {
  const items = [...brands, ...brands];

  return (
    <div className="bodh-marquee relative overflow-hidden">
      <div
        className="bodh-marquee-track flex w-max items-center gap-4 py-2"
        style={{ '--marquee-duration': `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {items.map((brand, index) => (
          <BrandCard key={`${brand.name}-${index}`} brand={brand} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent sm:w-28" />
    </div>
  );
}

export default function BrandShowcase() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-grey to-white py-20 sm:py-28">
      <div className="container-bodh">
        <Reveal>
          <p className="label-mono flex items-center justify-center gap-3 text-brand-royal">
            <span className="inline-block h-px w-8 bg-current opacity-60" />
            Shop the brands you already love
            <span className="inline-block h-px w-8 bg-current opacity-60" />
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-5 max-w-3xl text-balance text-center text-3xl leading-[1.08] sm:text-4xl lg:text-[2.9rem] text-brand-navy">
            India's Biggest Brands. Now Just a Shipment Away.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-brand-ink/70 sm:text-[17px]">
            Shop from India's leading marketplaces and labels — we handle the purchase, consolidation and international delivery so you don't have to.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 space-y-4 sm:mt-14">
        <BrandMarquee brands={BRANDS_ROW_1} reverse={false} duration={44} />
        <BrandMarquee brands={BRANDS_ROW_2} reverse duration={50} />
      </div>

      <div className="container-bodh">
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-[12px] leading-relaxed text-brand-ink/45">
            Brand names, logos and marks shown belong to their respective owners. Bodh Logistics is an independent shopping and logistics service and is not affiliated with, endorsed by, or partnered with any of these brands.
          </p>
        </Reveal>
      </div>
    </section>
  );
}