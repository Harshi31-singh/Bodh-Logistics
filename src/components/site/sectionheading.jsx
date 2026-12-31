import Reveal from './reveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  className = '',
}) {
  const isLight = tone === 'light';

  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow ? (
        <Reveal>
          <p
            className={`label-mono mb-5 flex items-center gap-3 ${
              align === 'center' ? 'justify-center' : ''
            } ${isLight ? 'text-brand-orange' : 'text-brand-royal'}`}
          >
            <span className="inline-block h-px w-8 bg-current opacity-60" />
            {eyebrow}
          </p>
        </Reveal>
      ) : null}
      <Reveal delay={0.05}>
        <h2
          className={`text-balance text-3xl leading-[1.08] sm:text-4xl lg:text-[2.9rem] ${
            isLight ? 'text-white' : 'text-brand-navy'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 text-base leading-relaxed sm:text-[17px] ${
              isLight ? 'text-white/70' : 'text-brand-ink/70'
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}