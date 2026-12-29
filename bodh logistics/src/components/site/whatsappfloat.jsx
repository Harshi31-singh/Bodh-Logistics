import { WHATSAPP_URL } from '@/lib/blog/brand';
import { WhatsAppIcon } from './SocialIcons';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none hidden translate-x-2 whitespace-nowrap rounded-full bg-brand-navy px-3.5 py-2 font-body text-[12px] font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
        Chat with Us on WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.75)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#1EBE5A] group-hover:shadow-[0_18px_36px_-10px_rgba(37,211,102,0.9)]">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}