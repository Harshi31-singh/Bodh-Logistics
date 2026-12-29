import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

/**
 * Question/answer list where each question is a real H3 containing the toggle
 * button — valid markup that keeps the heading structure crawlable.
 */
export default function QuestionList({ items, tone = 'dark' }) {
  const [openIndex, setOpenIndex] = useState(0);
  const isLight = tone === 'light';

  return (
    <div
      className={`divide-y border-y ${
        isLight ? 'divide-white/12 border-white/12' : 'divide-brand-navy/10 border-brand-navy/10'
      }`}
    >
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.q}>
            <h3 className="m-0">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : index)}
                aria-expanded={open}
                className={`flex w-full items-start gap-4 py-5 text-left font-heading text-[15px] font-semibold sm:text-base ${
                  isLight ? 'text-white' : 'text-brand-navy'
                }`}
              >
                <span className="mt-0.5 font-mono text-[11px] tracking-[0.2em] text-brand-orange">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">{item.q}</span>
                {open ? (
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-brand-orange" />
                ) : (
                  <Plus className="mt-1 h-4 w-4 shrink-0 text-brand-royal/60" />
                )}
              </button>
            </h3>
            {open ? (
              <p
                className={`pb-6 pl-10 pr-2 text-sm leading-relaxed ${
                  isLight ? 'text-white/65' : 'text-brand-ink/65'
                }`}
              >
                {item.a}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}