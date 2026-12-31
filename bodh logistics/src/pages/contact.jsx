import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Seo from '@/components/site/Seo';
import PageHero from '@/components/site/PageHero';
import SectionHeading from '@/components/site/sectionheading';
import Reveal from '@/components/site/reveal';
import ContactForm from '@/components/site/ContactForm';
import useSiteSettings from '@/hooks/usesitesetting';
import { WhatsAppIcon } from '@/components/site/SocialIcons';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/blog/brand';

function buildDetails({ email, phone, address, hours }) {
  return [
    { icon: Mail, label: 'Email', value: email, href: `mailto:${email}` },
    { icon: Phone, label: 'Phone', value: phone, href: `tel:${phone.replace(/\s/g, '')}` },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: WHATSAPP_DISPLAY, href: WHATSAPP_URL },
    { icon: MapPin, label: 'Office', value: address },
    { icon: Clock, label: 'Business hours', value: hours },
  ];
}

export default function Contact() {
  const details = buildDetails(useSiteSettings());

  return (
    <>
      <Seo
        title="Contact Bodh Logistics — Shopping, Sourcing and India to Bhutan Cargo"
        description="Talk to our team about shopping from India, factory sourcing or cargo movement into Bhutan. Send an enquiry and receive a reference number for your request."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />

      <PageHero
        breadcrumb="Contact"
        eyebrow="Contact us"
        title="Talk to a team that reads the details."
        description="Share the requirement, the route or the problem. Enquiries are logged with a reference so nothing depends on someone remembering an email."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-bodh grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Reach us" title="Direct lines to the team." />
            <div className="mt-8 grid gap-3">
              {details.map(({ icon: Icon, label, value, href }, index) => (
                <Reveal key={label} delay={index * 0.05}>
                  <div className="flex items-start gap-4 rounded-xl border border-brand-navy/10 bg-brand-grey/50 p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-royal ring-1 ring-brand-navy/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-brand-navy/40">
                        {label}
                      </p>
                      {href ? (
                        <a href={href} className="mt-1 block font-body text-[13.5px] font-medium text-brand-navy hover:text-brand-royal">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 font-body text-[13.5px] font-medium text-brand-navy">{value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-7 rounded-xl border border-brand-navy/10 bg-white p-4 text-[12.5px] leading-relaxed text-brand-ink/60">
                Contact details shown here are managed in the admin settings. Any field still marked as
                pending will be replaced once the business confirms it — we do not publish invented phone
                numbers or addresses.
              </p>
            </Reveal>
          </div>

          <div className="rounded-[24px] border border-brand-navy/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(16,43,78,0.5)] sm:p-8">
            <p className="label-mono text-brand-royal">Send an enquiry</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-navy">What can we help with?</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}