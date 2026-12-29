import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Image } from '@/components/ui/image';

export default function PageHero({ eyebrow, title, description, image, breadcrumb }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
      {image ? (
        <>
          <Image src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy via-brand-navy/92 to-brand-navy/55" />
        </>
      ) : null}
      <div className="pointer-events-none absolute inset-0 -z-10 hairline-grid opacity-60" />

      <div className="container-bodh relative">
        {breadcrumb ? (
          <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
            <Link to="/" className="hover:text-white/70">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white/60">{breadcrumb}</span>
          </p>
        ) : null}

        <p className="label-mono text-brand-orange">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-balance text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.025em]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/65 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}