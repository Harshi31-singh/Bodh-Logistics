import { Image } from '@/components/ui/image';
import { LOGO_URL } from '@/lib/blog/brand';

/**
 * Renders the supplied Bodh Logistics logo exactly as provided. The artwork is a
 * white roundel on a black square, so it is shown inside a circular badge that
 * masks the square's corners — the mark itself is never recoloured, stretched
 * or re-created.
 */
export default function BrandLogo({ light = false, size = 44, className = '' }) {
  if (LOGO_URL) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ${
          light ? 'ring-white/30' : 'ring-brand-navy/10'
        } ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={LOGO_URL}
          alt="Bodh Logistics"
          fittingType="fill"
          className="h-full w-full"
          style={{ transform: 'scale(1.9)' }}
        />
      </span>
    );
  }

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-[10px] brand-gradient">
        <span className="font-heading text-lg font-bold leading-none text-white">B</span>
        <span
          className={`absolute -bottom-1 -right-1 h-2 w-2 rounded-full border-2 ${
            light ? 'border-brand-navy' : 'border-white'
          } bg-brand-deep`}
        />
      </span>
      <span className="leading-none">
        <span
          className={`block font-heading text-[17px] font-bold tracking-[0.16em] ${
            light ? 'text-white' : 'text-brand-navy'
          }`}
        >
          BODH
        </span>
        <span
          className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.34em] ${
            light ? 'text-white/55' : 'text-brand-ink/70'
          }`}
        >
          Logistics
        </span>
      </span>
    </span>
  );
}