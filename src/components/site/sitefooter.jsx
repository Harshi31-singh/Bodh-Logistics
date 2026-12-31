import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import useSiteSettings from '@/hooks/usesitesetting';
import BrandLogo from './brandlogo';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './socialicons';
import { FACEBOOK_URL, INSTAGRAM_URL, PHONE_TEL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/blog/brand';

const SERVICES = [
  { label: 'Shop from India', to: '/services/shop-from-india' },
  { label: 'Factory Sourcing', to: '/services/factory-sourcing' },
  { label: 'Product Procurement', to: '/raise-request' },
  { label: 'International Logistics', to: '/services/international-logistics' },
  { label: 'Air Freight', to: '/services/international-logistics#air-freight' },
  { label: 'Sea Freight', to: '/services/international-logistics#sea-freight' },
  { label: 'Road Transportation', to: '/services/international-logistics#road-transport' },
  { label: 'Cargo Services', to: '/services/international-logistics#cargo-freight' },
];

const COUNTRIES = [
  { label: 'India to Nepal', to: '/shipping-from-india-to-nepal' },
  { label: 'India to Bhutan', to: '/shipping-from-india-to-bhutan' },
  { label: 'India to USA', to: '/shipping-from-india-to-usa' },
  { label: 'India to UK', to: '/shipping-from-india-to-uk' },
  { label: 'India to UAE', to: '/shipping-from-india-to-uae' },
  { label: 'India to Canada', to: '/shipping-from-india-to-canada' },
  { label: 'India to Australia', to: '/shipping-from-india-to-australia' },
  { label: 'India to Singapore', to: '/shipping-from-india-to-singapore' },
];

const SUPPORT = [
  { label: 'Raise a Request', to: '/raise-request' },
  { label: 'Request a Quote', to: '/get-quote' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Customised Requirements', to: '/raise-request' },
  { label: 'Frequently Asked Questions', to: '/faqs' },
];

function Column({ title, links }) {
  return (
    <div>
      <p className="label-mono text-brand-orange">{title}</p>
      <ul className="mt-5 space-y-2.5">
        {links.map((item) => (
          <li key={`${item.to}-${item.label}`}>
            <Link
              to={item.to}
              className="font-body text-[13px] text-white/60 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  const contact = useSiteSettings();

  return (
    <footer className="relative overflow-hidden bg-brand-navy text-white">
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-50" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-orange/20 blur-[110px]" />

      <div className="container-bodh relative py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <Link to="/" aria-label="Bodh Logistics home">
              <BrandLogo light size={56} />
            </Link>
            <p className="mt-5 max-w-xs font-body text-[13px] leading-relaxed text-white/55">
              An India-based sourcing and logistics partner for international buyers. Buy Indian
              products online, source from Indian factories and move cargo worldwide — with
              documented quotations at every step.
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-2.5 font-body text-[13px] text-white/70 transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-brand-orange" />
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 font-body text-[13px] text-white/70 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-orange" />
                {contact.email}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 font-body text-[13px] text-white/70 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-brand-orange" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Bodh Logistics on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-brand-orange hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Bodh Logistics on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-brand-orange hover:text-white"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>

            <Link
              to="/raise-request"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 font-body text-[12.5px] font-bold text-white transition-colors hover:bg-brand-deep"
            >
              Raise a Request
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Column title="Our Services" links={SERVICES} />
          <Column title="Countries We Serve" links={COUNTRIES} />
          <div>
            <Column title="Customer Support" links={SUPPORT} />
            <Link
              to="/countries"
              className="mt-4 inline-flex items-center gap-1.5 font-body text-[12.5px] font-semibold text-brand-orange transition-colors hover:text-white"
            >
              View all 62 countries
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[11.5px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bodh Logistics. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/track-shipment" className="hover:text-white/80">
              Track Shipment
            </Link>
            <Link to="/login" className="hover:text-white/80">
              Customer Login
            </Link>
            <Link to="/privacy" className="hover:text-white/80">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white/80">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}