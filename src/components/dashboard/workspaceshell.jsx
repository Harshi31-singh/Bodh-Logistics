import { Link } from 'react-router-dom';
import { LogOut, ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function WorkspaceShell({ user, nav, active, onNavigate, title, subtitle, children }) {
  const current = nav.find((item) => item.key === active);

  return (
    <div className="min-h-screen bg-brand-grey">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col justify-between bg-brand-navy px-5 py-6 lg:flex">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-brand-orange font-heading text-lg font-bold text-brand-navy">
              B
            </span>
            <span className="leading-none">
              <span className="block font-heading text-[15px] font-bold tracking-[0.16em] text-white">
                BODH
              </span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
                Logistics
              </span>
            </span>
          </Link>

          <nav className="mt-8 space-y-1">
            {nav.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => onNavigate(key)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-body text-[13px] transition-colors ${
                  active === key
                    ? 'bg-white/12 font-semibold text-white'
                    : 'text-white/55 hover:bg-white/5 hover:text-white/85'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/10 pt-5">
          <div>
            <p className="truncate font-body text-[13px] font-semibold text-white">
              {user?.full_name || user?.email || 'Account'}
            </p>
            <p className="truncate font-body text-[11px] text-white/40">{user?.email}</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 font-body text-[11.5px] text-white/45 transition-colors hover:text-white/80"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to website
          </Link>
          <button
            type="button"
            onClick={() => base44.auth.logout('/')}
            className="flex items-center gap-2 font-body text-[11.5px] text-white/45 transition-colors hover:text-brand-orange"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-brand-navy/10 bg-white/92 backdrop-blur-xl">
          <div className="flex flex-wrap items-end justify-between gap-3 px-5 py-4 sm:px-8">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-brand-navy/35">
                {current?.group || 'Workspace'}
              </p>
              <h1 className="mt-1 font-heading text-xl font-semibold text-brand-navy sm:text-[22px]">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-1 font-body text-[12.5px] text-brand-ink/55">{subtitle}</p>
              ) : null}
            </div>
            <Link
              to="/get-quote"
              className="rounded-full bg-brand-orange px-4 py-2.5 font-body text-[12px] font-bold text-brand-navy transition-all hover:-translate-y-0.5"
            >
              New request
            </Link>
          </div>

          <div className="flex gap-1 overflow-x-auto border-t border-brand-navy/5 px-3 py-2 lg:hidden">
            {nav.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => onNavigate(key)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-body text-[12px] ${
                  active === key ? 'bg-brand-navy text-white' : 'text-brand-navy/55'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        <main className="px-5 py-7 sm:px-8 sm:py-9">{children}</main>
      </div>
    </div>
  );
}