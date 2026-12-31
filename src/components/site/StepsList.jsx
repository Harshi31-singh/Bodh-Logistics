import Reveal from './reveal';

export default function StepsList({ steps, tone = 'light' }) {
  const isDark = tone === 'dark';

  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-brand-navy/10 bg-brand-navy/10 sm:grid-cols-2">
      {steps.map((step, index) => (
        <Reveal key={step.title} delay={index * 0.05}>
          <li className={`flex h-full gap-4 p-6 ${isDark ? 'bg-brand-navy' : 'bg-white'}`}>
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-[11px] font-bold ${
                isDark ? 'bg-white/10 text-brand-orange' : 'bg-brand-navy/5 text-brand-royal'
              }`}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3
                className={`font-heading text-[15px] font-semibold leading-snug ${
                  isDark ? 'text-white' : 'text-brand-navy'
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-1.5 text-[13px] leading-relaxed ${
                  isDark ? 'text-white/55' : 'text-brand-ink/60'
                }`}
              >
                {step.description}
              </p>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}