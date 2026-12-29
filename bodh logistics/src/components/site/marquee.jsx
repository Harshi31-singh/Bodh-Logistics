export default function Marquee({
  items,
  duration = 34,
  variant = 'dark',
  className = '',
}) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`bodh-marquee relative overflow-hidden border-y ${
        isDark
          ? 'border-white/10 bg-brand-navy text-white'
          : 'border-brand-navy/10 bg-brand-grey text-brand-navy'
      } ${className}`}
      aria-hidden="true"
    >
      <div
        className="bodh-marquee-track flex w-max items-center"
        style={{ '--marquee-duration': `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <span
                key={`${copy}-${index}`}
                className="flex items-center gap-6 whitespace-nowrap py-5 pr-6 font-heading text-[13px] font-medium uppercase tracking-[0.32em] sm:text-sm"
              >
                {item}
                <span className="text-brand-orange">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}