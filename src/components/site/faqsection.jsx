import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Reveal from './reveal';

export default function FaqSection({ items, className = '' }) {
  return (
    <Reveal className={className}>
      <Accordion type="single" collapsible className="divide-y divide-brand-navy/10 border-y border-brand-navy/10">
        {items.map((item, index) => (
          <AccordionItem key={item.q} value={`item-${index}`} className="border-0">
            <AccordionTrigger className="group py-5 text-left font-heading text-[15px] font-semibold text-brand-navy hover:no-underline sm:text-base">
              <span className="flex items-start gap-4">
                <span className="mt-0.5 font-mono text-[11px] tracking-[0.2em] text-brand-orange">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.q}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6 pl-10 pr-2 text-sm leading-relaxed text-brand-ink/65">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Reveal>
  );
}