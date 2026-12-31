import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from './brandlogo';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Shop from India', to: '/services/shop-from-india' },
  { label: 'Factory Sourcing', to: '/services/factory-sourcing' },
  { label: 'International Logistics', to: '/services/international-logistics' },
  { label: 'Countries We Serve', to: '/countries' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const overlay = pathname === '/' && !scrolled;

  const linkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 font-body text-[12px] font-medium tracking-wide transition-colors ${
      overlay
        ? isActive
          ? 'text-white'
          : 'text-white/70 hover:text-white'
        : isActive
          ? 'text-brand-royal'
          : 'text-brand-ink/80 hover:text-brand-navy'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        overlay
          ? 'border-b border-white/10 bg-transparent'
          : 'border-b border-brand-navy/10 bg-white/95 backdrop-blur-xl'
      }`}
    >
      <div className="container-bodh flex h-[76px] items-center justify-between gap-5">
        <Link to="/" aria-label="Bodh Logistics home" className="shrink-0">
          <BrandLogo light={overlay} size={52} />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/login"
            className={`hidden rounded-full border px-4 py-2 font-body text-[12.5px] font-semibold transition-colors 2xl:block ${
              overlay
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-brand-navy/15 text-brand-navy hover:bg-brand-grey'
            }`}
          >
            Login
          </Link>
          <Link
            to="/raise-request"
            className="hidden rounded-full bg-brand-orange px-5 py-2.5 font-body text-[12.5px] font-bold text-white shadow-[0_10px_24px_-14px_rgba(244,119,33,0.95)] transition-all hover:-translate-y-0.5 hover:bg-brand-deep sm:inline-flex sm:items-center sm:gap-1.5"
          >
            Raise a Request
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors xl:hidden ${
              overlay ? 'border-white/25 text-white' : 'border-brand-navy/15 text-brand-navy'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-brand-navy/10 bg-white transition-[max-height] duration-500 xl:hidden ${
          menuOpen ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0'
        }`}
      >
        <nav className="container-bodh flex flex-col py-4">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className="border-b border-brand-navy/5 py-3 font-heading text-[15px] font-medium text-brand-navy"
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              className="rounded-full border border-brand-navy/15 py-3 text-center font-body text-sm font-semibold text-brand-navy"
            >
              Login
            </Link>
            <Link
              to="/raise-request"
              className="rounded-full bg-brand-orange py-3 text-center font-body text-sm font-bold text-white"
            >
              Raise a Request
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}