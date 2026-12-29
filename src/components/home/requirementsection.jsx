import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import RequirementForm from '@/components/forms/RequirementForm';
import useSiteSettings from '@/hooks/usesitesetting';
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/blog/brand';

export default function RequirementSection({ defaultDestination = '', defaultService = '' }) {
  const contact = useSiteSettings();

  return (
    <section id="raise-request" className="scroll-mt-24 bg-brand-light/60 py-20 sm:py-24">
      <div className="container-bodh">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <Reveal>
              <p className="label-mono flex items-center gap-3 text-brand-deep">
                <span className="inline-block h-px w-8 bg-current opacity-60" />
                Customer connection
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance font-heading text-3xl leading-[1.08] text-brand-navy sm:text-4xl lg:text-[2.9rem]">
                Have a requirement? Let&apos;s make it happen.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-brand-ink/80 sm:text-base">
                Looking for something specific? Need a product sourced from India, an international
                shipment, or a customized logistics solution? Tell us what you need. Our team will
                review your request and get back to you.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 rounded-2xl border border-brand-orange/25 bg-white p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-ink/50">
                  Direct contact
                </p>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="mt-2 block font-heading text-2xl font-semibold text-brand-navy hover:text-brand-deep"
                >
                  {PHONE_DISPLAY}
                </a>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 font-body text-[13px] font-bold text-white transition-colors hover:bg-brand-deep"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white px-5 py-3 font-body text-[13px] font-semibold text-brand-navy transition-colors hover:border-brand-orange/60 hover:text-brand-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </div>

                <div className="mt-5 space-y-2 border-t border-brand-navy/10 pt-4 font-body text-[12.5px] text-brand-ink/70">
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brand-orange" />
                    <a href={`mailto:${contact.email}`} className="hover:text-brand-deep">
                      {contact.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-brand-orange" />
                    {contact.hours}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 font-body text-[12px] leading-relaxed text-brand-ink/60">
                Every request is logged with a reference number, so your enquiry never depends on
                someone remembering an email. Services beyond the ones listed on this website are
                welcome — that is exactly what this form is for.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-brand-navy/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(244,119,33,0.6)] sm:p-8">
              <p className="label-mono text-brand-deep">Raise a request</p>
              <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">
                Tell us what you need
              </h3>
              <p className="mt-2 font-body text-[12.5px] leading-relaxed text-brand-ink/65">
                Fields marked required help us quote accurately. Share as much detail as you have —
                approximations are fine.
              </p>
              <div className="mt-6">
                <RequirementForm
                  defaultDestination={defaultDestination}
                  defaultService={defaultService}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}